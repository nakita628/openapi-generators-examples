import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisRbacAuthorizationK8sIoV1IndexKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', keyArgs] as const
}

export function useGetApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.clusterrolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.clusterrolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'POST'] as const
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.clusterrolebindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'DELETE'] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.clusterrolebindings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', params] as const
}

export function useGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PUT'] as const
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PATCH'] as const
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterrolebindings(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1ClusterrolesKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', keyArgs] as const
}

export function useGetApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolesKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'POST'] as const
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisRbacAuthorizationK8sIoV1ClusterrolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.post(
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'DELETE'] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'rbac.authorization.k8s.io'
        ].v1.clusterroles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1ClusterrolesNameKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', params] as const
}

export function useGetApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1ClusterrolesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PUT'] as const
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'DELETE'] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PATCH'] as const
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .clusterroles(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    params,
    keyArgs,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey(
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey(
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'POST',
  ] as const
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'DELETE',
  ] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PUT',
  ] as const
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .rolebindings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    params,
    keyArgs,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'POST',
  ] as const
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'DELETE',
  ] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PUT',
  ] as const
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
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
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
          .namespaces(params)
          .roles(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1RolebindingsKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/rolebindings'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1Rolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1RolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1Rolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1RolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1RolesKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/roles'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1Roles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1RolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1Roles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1RolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.clusterrolebindings.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.clusterrolebindings.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/{name}',
    params,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterrolebindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterrolebindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchClusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchClusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesNameKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/{name}', params] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterroles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchClusterrolesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .clusterroles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings',
    params,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameKey(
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
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .rolebindings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameKey(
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
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .rolebindings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles',
    params,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
          .namespaces(params)
          .roles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchRolebindingsKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchRolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchRolebindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisRbacAuthorizationK8sIoV1WatchRolesKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/roles'] as const
}

export function useGetApisRbacAuthorizationK8sIoV1WatchRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisRbacAuthorizationK8sIoV1WatchRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisRbacAuthorizationK8sIoV1WatchRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['rbac.authorization.k8s.io'].v1.watch.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
