import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisApiregistrationK8sIoV1IndexKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/'] as const
}

export function useGetApisApiregistrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisApiregistrationK8sIoV1ApiservicesKey(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', keyArgs] as const
}

export function useGetApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiregistration.k8s.io'].v1.apiservices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiregistration.k8s.io'].v1.apiservices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisApiregistrationK8sIoV1ApiservicesKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'POST'] as const
}

export function usePostApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisApiregistrationK8sIoV1ApiservicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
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
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.post(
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

export function getDeleteApisApiregistrationK8sIoV1ApiservicesKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'DELETE'] as const
}

export function useDeleteApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisApiregistrationK8sIoV1ApiservicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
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
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.delete(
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

export function getGetApisApiregistrationK8sIoV1ApiservicesNameKey(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', params] as const
}

export function useGetApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PUT'] as const
}

export function usePutApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisApiregistrationK8sIoV1ApiservicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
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
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisApiregistrationK8sIoV1ApiservicesNameKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'DELETE'] as const
}

export function useDeleteApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisApiregistrationK8sIoV1ApiservicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PATCH'] as const
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisApiregistrationK8sIoV1ApiservicesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisApiregistrationK8sIoV1ApiservicesNameStatusKey(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', params] as const
}

export function useGetApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1ApiservicesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameStatusKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PUT'] as const
}

export function usePutApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisApiregistrationK8sIoV1ApiservicesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PATCH'] as const
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisApiregistrationK8sIoV1WatchApiservicesKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/watch/apiservices'] as const
}

export function useGetApisApiregistrationK8sIoV1WatchApiservices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1WatchApiservicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiregistration.k8s.io'].v1.watch.apiservices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1WatchApiservices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1WatchApiservicesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['apiregistration.k8s.io'].v1.watch.apiservices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisApiregistrationK8sIoV1WatchApiservicesNameKey(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}', params] as const
}

export function useGetApisApiregistrationK8sIoV1WatchApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1WatchApiservicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch
          .apiservices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisApiregistrationK8sIoV1WatchApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisApiregistrationK8sIoV1WatchApiservicesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch
          .apiservices(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
