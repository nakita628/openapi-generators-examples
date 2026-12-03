import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisFlowcontrolApiserverK8sIoV1IndexKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/'] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1FlowschemasKey(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', keyArgs] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.flowschemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.flowschemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisFlowcontrolApiserverK8sIoV1FlowschemasKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', 'POST'] as const
}

export function usePostApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisFlowcontrolApiserverK8sIoV1FlowschemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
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
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.flowschemas.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', 'DELETE'] as const
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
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
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.flowschemas.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
) {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', params] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'PUT'] as const
}

export function usePutApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'DELETE'] as const
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'PATCH'] as const
}

export function usePatchApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    params,
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status', 'PUT'] as const
}

export function usePutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    keyArgs,
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.prioritylevelconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.prioritylevelconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    'POST',
  ] as const
}

export function usePostApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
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
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.prioritylevelconfigurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    'DELETE',
  ] as const
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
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
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.prioritylevelconfigurations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'PUT',
  ] as const
}

export function usePutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    params,
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas'] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch.flowschemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch.flowschemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameKey(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
  >[0],
) {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/{name}', params] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .flowschemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .flowschemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'flowcontrol.apiserver.k8s.io'
          ].v1.watch.prioritylevelconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'flowcontrol.apiserver.k8s.io'
          ].v1.watch.prioritylevelconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .prioritylevelconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .prioritylevelconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
