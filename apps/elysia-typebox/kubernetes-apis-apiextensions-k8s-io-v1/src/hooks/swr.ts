import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisApiextensionsK8sIoV1IndexKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/'] as const
}

export function useGetApisApiextensionsK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsKey(
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', keyArgs] as const
}

export function useGetApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiextensions.k8s.io'].v1.customresourcedefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiextensions.k8s.io'].v1.customresourcedefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', 'POST'] as const
}

export function usePostApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'apiextensions.k8s.io'
        ].v1.customresourcedefinitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', 'DELETE'] as const
}

export function useDeleteApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'apiextensions.k8s.io'
        ].v1.customresourcedefinitions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}', params] as const
}

export function useGetApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}', 'PUT'] as const
}

export function usePutApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    params,
  ] as const
}

export function useGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1
          .customresourcedefinitions(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions'] as const
}

export function useGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiextensions.k8s.io'].v1.watch.customresourcedefinitions.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiextensions.k8s.io'].v1.watch.customresourcedefinitions.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
) {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/{name}',
    params,
  ] as const
}

export function useGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1.watch
          .customresourcedefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiextensions.k8s.io'].v1.watch
          .customresourcedefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
