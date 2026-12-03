import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisSchedulingK8sIoV1IndexKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/'] as const
}

export function useGetApisSchedulingK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisSchedulingK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisSchedulingK8sIoV1PriorityclassesKey(
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', keyArgs] as const
}

export function useGetApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1PriorityclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['scheduling.k8s.io'].v1.priorityclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1PriorityclassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['scheduling.k8s.io'].v1.priorityclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisSchedulingK8sIoV1PriorityclassesKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', 'POST'] as const
}

export function usePostApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisSchedulingK8sIoV1PriorityclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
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
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.post(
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

export function getDeleteApisSchedulingK8sIoV1PriorityclassesKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses', 'DELETE'] as const
}

export function useDeleteApisSchedulingK8sIoV1Priorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisSchedulingK8sIoV1PriorityclassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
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
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.priorityclasses.delete(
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

export function getGetApisSchedulingK8sIoV1PriorityclassesNameKey(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
) {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', params] as const
}

export function useGetApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1PriorityclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1PriorityclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisSchedulingK8sIoV1PriorityclassesNameKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'PUT'] as const
}

export function usePutApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisSchedulingK8sIoV1PriorityclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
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
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisSchedulingK8sIoV1PriorityclassesNameKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'DELETE'] as const
}

export function useDeleteApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisSchedulingK8sIoV1PriorityclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['delete']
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
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisSchedulingK8sIoV1PriorityclassesNameKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/priorityclasses/{name}', 'PATCH'] as const
}

export function usePatchApisSchedulingK8sIoV1PriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisSchedulingK8sIoV1PriorityclassesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']>['patch']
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
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['scheduling.k8s.io']['v1']['priorityclasses']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1
          .priorityclasses(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisSchedulingK8sIoV1WatchPriorityclassesKey() {
  return ['apis', '/apis/scheduling.k8s.io/v1/watch/priorityclasses'] as const
}

export function useGetApisSchedulingK8sIoV1WatchPriorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1WatchPriorityclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['scheduling.k8s.io'].v1.watch.priorityclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisSchedulingK8sIoV1WatchPriorityclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1WatchPriorityclassesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['scheduling.k8s.io'].v1.watch.priorityclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisSchedulingK8sIoV1WatchPriorityclassesNameKey(
  params: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
  >[0],
) {
  return ['apis', '/apis/scheduling.k8s.io/v1/watch/priorityclasses/{name}', params] as const
}

export function useGetApisSchedulingK8sIoV1WatchPriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1WatchPriorityclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch
          .priorityclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisSchedulingK8sIoV1WatchPriorityclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisSchedulingK8sIoV1WatchPriorityclassesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['scheduling.k8s.io']['v1']['watch']['priorityclasses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['scheduling.k8s.io'].v1.watch
          .priorityclasses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
