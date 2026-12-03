import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisStoragemigrationK8sIoV1IndexKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/'] as const
}

export function useGetApisStoragemigrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['storagemigration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStoragemigrationK8sIoV1StorageversionmigrationsKey(
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', keyArgs] as const
}

export function useGetApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storagemigration.k8s.io'].v1.storageversionmigrations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storagemigration.k8s.io'].v1.storageversionmigrations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisStoragemigrationK8sIoV1StorageversionmigrationsKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'POST'] as const
}

export function usePostApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisStoragemigrationK8sIoV1StorageversionmigrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'storagemigration.k8s.io'
        ].v1.storageversionmigrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/storageversionmigrations', 'DELETE'] as const
}

export function useDeleteApisStoragemigrationK8sIoV1Storageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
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
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'storagemigration.k8s.io'
        ].v1.storageversionmigrations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    params,
  ] as const
}

export function useGetApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PUT',
  ] as const
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    params,
  ] as const
}

export function useGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey() {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisStoragemigrationK8sIoV1StorageversionmigrationsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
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
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['storagemigration.k8s.io']['v1']['storageversionmigrations']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1
          .storageversionmigrations(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsKey() {
  return ['apis', '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations'] as const
}

export function useGetApisStoragemigrationK8sIoV1WatchStorageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storagemigration.k8s.io'].v1.watch.storageversionmigrations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1WatchStorageversionmigrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['storagemigration.k8s.io'].v1.watch.storageversionmigrations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameKey(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
) {
  return [
    'apis',
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/{name}',
    params,
  ] as const
}

export function useGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.watch
          .storageversionmigrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisStoragemigrationK8sIoV1WatchStorageversionmigrationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['storagemigration.k8s.io']['v1']['watch']['storageversionmigrations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['storagemigration.k8s.io'].v1.watch
          .storageversionmigrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
