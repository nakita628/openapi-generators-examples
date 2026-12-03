import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getProjectNameKey() {
  return ['{projectName}'] as const
}

export function getGetProjectNameZonesZonePoolsKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{projectName}', '/{projectName}/zones/{zone}/pools', params, params2, keyArgs] as const
}

export function useGetProjectNameZonesZonePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).zones(params2).pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectNameZonesZonePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).zones(params2).pools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools', 'POST'] as const
}

export function usePostProjectNameZonesZonePools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectNameZonesZonePoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectNameZonesZonePoolsPoolNameKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
) {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetProjectNameZonesZonePoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectNameZonesZonePoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsPoolNameKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools/{poolName}', 'POST'] as const
}

export function usePostProjectNameZonesZonePoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectNameZonesZonePoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectNameZonesZonePoolsPoolNameReplicasKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetProjectNameZonesZonePoolsPoolNameReplicas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameReplicasKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectNameZonesZonePoolsPoolNameReplicas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameReplicasKey(
            params,
            params2,
            params3,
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
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectNameZonesZonePoolsPoolNameReplicasReplicaNameKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
) {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetProjectNameZonesZonePoolsPoolNameReplicasReplicaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameReplicasReplicaNameKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectNameZonesZonePoolsPoolNameReplicasReplicaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectNameZonesZonePoolsPoolNameReplicasReplicaNameKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}',
    'POST',
  ] as const
}

export function usePostProjectNameZonesZonePoolsPoolNameReplicasReplicaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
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
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/replicas/{replicaName}/restart',
    'POST',
  ] as const
}

export function usePostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
        >['restart']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
          >['restart']['post']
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
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['replicas']
              >['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .replicas(params4)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsPoolNameResizeKey() {
  return ['{projectName}', '/{projectName}/zones/{zone}/pools/{poolName}/resize', 'POST'] as const
}

export function usePostProjectNameZonesZonePoolsPoolNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectNameZonesZonePoolsPoolNameResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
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
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['zones']>['pools']>['resize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .resize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateKey() {
  return [
    '{projectName}',
    '/{projectName}/zones/{zone}/pools/{poolName}/updateTemplate',
    'POST',
  ] as const
}

export function usePostProjectNameZonesZonePoolsPoolNameUpdateTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['zones']>['pools']
        >['updateTemplate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['zones']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['zones']>['pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['zones']>['pools']
            >['updateTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['zones']>['pools']
          >['updateTemplate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['zones']>['pools']
          >['updateTemplate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectNameZonesZonePoolsPoolNameUpdateTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['zones']>['pools']
            >['updateTemplate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['zones']>['pools']
          >['updateTemplate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['zones']>['pools']
          >['updateTemplate']['post']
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
                ReturnType<ReturnType<typeof client>['zones']>['pools']
              >['updateTemplate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['zones']>['pools']
              >['updateTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .zones(params2)
          .pools(params3)
          .updateTemplate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
