import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1ClustersClusterArnScramSecretsKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', params, keyArgs] as const
}

export function useGetV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnScramSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params)['scram-secrets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnScramSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params)['scram-secrets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ClustersClusterArnScramSecretsKey() {
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', 'POST'] as const
}

export function usePostV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersClusterArnScramSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          ['scram-secrets'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ClustersClusterArnScramSecretsKey() {
  return ['v1', '/v1/clusters/{clusterArn}/scram-secrets', 'PATCH'] as const
}

export function usePatchV1ClustersClusterArnScramSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ClustersClusterArnScramSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['scram-secrets']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          ['scram-secrets'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersKey(options?: Parameters<typeof client.v1.clusters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters', keyArgs] as const
}

export function useGetV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ClustersKey() {
  return ['v1', '/v1/clusters', 'POST'] as const
}

export function usePostV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.clusters.post>[0]
      options?: Parameters<typeof client.v1.clusters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.clusters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.clusters.post>[0]
        options?: Parameters<typeof client.v1.clusters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.clusters.post>[0]
            options?: Parameters<typeof client.v1.clusters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ClustersKey(options?: Parameters<typeof client.api.v2.clusters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/clusters', keyArgs] as const
}

export function useGetApiV2Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ClustersKey() {
  return ['api', '/api/v2/clusters', 'POST'] as const
}

export function usePostApiV2Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.clusters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.clusters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.clusters.post>[0]
      options?: Parameters<typeof client.api.v2.clusters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.clusters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.clusters.post>[0]
        options?: Parameters<typeof client.api.v2.clusters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.clusters.post>[0]
            options?: Parameters<typeof client.api.v2.clusters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConfigurationsKey(
  options?: Parameters<typeof client.v1.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations', keyArgs] as const
}

export function useGetV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConfigurationsKey() {
  return ['v1', '/v1/configurations', 'POST'] as const
}

export function usePostV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.configurations.post>[0]
      options?: Parameters<typeof client.v1.configurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.configurations.post>[0]
        options?: Parameters<typeof client.v1.configurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.configurations.post>[0]
            options?: Parameters<typeof client.v1.configurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1VpcConnectionKey() {
  return ['v1', '/v1/vpc-connection', 'POST'] as const
}

export function usePostV1VpcConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['vpc-connection']['post']>[0]
      options?: Parameters<(typeof client.v1)['vpc-connection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VpcConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['vpc-connection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['vpc-connection']['post']>[0]
        options?: Parameters<(typeof client.v1)['vpc-connection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['vpc-connection']['post']>[0]
            options?: Parameters<(typeof client.v1)['vpc-connection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['vpc-connection'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnKey(params: Parameters<typeof client.v1.clusters>[0]) {
  return ['v1', '/v1/clusters/{clusterArn}', params] as const
}

export function useGetV1ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ClustersClusterArnKey() {
  return ['v1', '/v1/clusters/{clusterArn}', 'DELETE'] as const
}

export function useDeleteV1ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ClustersClusterArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.clusters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnPolicyKey(
  params: Parameters<typeof client.v1.clusters>[0],
) {
  return ['v1', '/v1/clusters/{clusterArn}/policy', params] as const
}

export function useGetV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnPolicyKey() {
  return ['v1', '/v1/clusters/{clusterArn}/policy', 'PUT'] as const
}

export function usePutV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.clusters(params).policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ClustersClusterArnPolicyKey() {
  return ['v1', '/v1/clusters/{clusterArn}/policy', 'DELETE'] as const
}

export function useDeleteV1ClustersClusterArnPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ClustersClusterArnPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['policy']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['policy']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConfigurationsArnKey(
  params: Parameters<typeof client.v1.configurations>[0],
) {
  return ['v1', '/v1/configurations/{arn}', params] as const
}

export function useGetV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConfigurationsArnKey() {
  return ['v1', '/v1/configurations/{arn}', 'PUT'] as const
}

export function usePutV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConfigurationsArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.configurations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.configurations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configurations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConfigurationsArnKey() {
  return ['v1', '/v1/configurations/{arn}', 'DELETE'] as const
}

export function useDeleteV1ConfigurationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConfigurationsArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.configurations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configurations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1VpcConnectionArnKey(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
) {
  return ['v1', '/v1/vpc-connection/{arn}', params] as const
}

export function useGetV1VpcConnectionArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VpcConnectionArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['vpc-connection'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VpcConnectionArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VpcConnectionArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['vpc-connection'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1VpcConnectionArnKey() {
  return ['v1', '/v1/vpc-connection/{arn}', 'DELETE'] as const
}

export function useDeleteV1VpcConnectionArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['vpc-connection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1VpcConnectionArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['vpc-connection']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['vpc-connection'](params).delete(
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

export function getGetApiV2ClustersClusterArnKey(
  params: Parameters<typeof client.api.v2.clusters>[0],
) {
  return ['api', '/api/v2/clusters/{clusterArn}', params] as const
}

export function useGetApiV2ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersClusterArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClustersClusterArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersClusterArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OperationsClusterOperationArnKey(
  params: Parameters<typeof client.v1.operations>[0],
) {
  return ['v1', '/v1/operations/{clusterOperationArn}', params] as const
}

export function useGetV1OperationsClusterOperationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OperationsClusterOperationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OperationsClusterOperationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OperationsClusterOperationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2OperationsClusterOperationArnKey(
  params: Parameters<typeof client.api.v2.operations>[0],
) {
  return ['api', '/api/v2/operations/{clusterOperationArn}', params] as const
}

export function useGetApiV2OperationsClusterOperationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2OperationsClusterOperationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2OperationsClusterOperationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.operations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.operations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2OperationsClusterOperationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.operations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.operations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConfigurationsArnRevisionsRevisionKey(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
) {
  return ['v1', '/v1/configurations/{arn}/revisions/{revision}', params, params2] as const
}

export function useGetV1ConfigurationsArnRevisionsRevision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnRevisionsRevisionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configurations(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigurationsArnRevisionsRevision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  params2: Parameters<ReturnType<typeof client.v1.configurations>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnRevisionsRevisionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .configurations(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnBootstrapBrokersKey(
  params: Parameters<typeof client.v1.clusters>[0],
) {
  return ['v1', '/v1/clusters/{clusterArn}/bootstrap-brokers', params] as const
}

export function useGetV1ClustersClusterArnBootstrapBrokers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnBootstrapBrokersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          ['bootstrap-brokers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnBootstrapBrokers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnBootstrapBrokersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['bootstrap-brokers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          ['bootstrap-brokers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CompatibleKafkaVersionsKey(
  options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/compatible-kafka-versions', keyArgs] as const
}

export function useGetV1CompatibleKafkaVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CompatibleKafkaVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['compatible-kafka-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CompatibleKafkaVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['compatible-kafka-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CompatibleKafkaVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['compatible-kafka-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['compatible-kafka-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnOperationsKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/operations', params, keyArgs] as const
}

export function useGetV1ClustersClusterArnOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ClustersClusterArnOperationsKey(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/clusters/{clusterArn}/operations', params, keyArgs] as const
}

export function useGetApiV2ClustersClusterArnOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersClusterArnOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClustersClusterArnOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.clusters>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClustersClusterArnOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.clusters>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.clusters(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConfigurationsArnRevisionsKey(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations/{arn}/revisions', params, keyArgs] as const
}

export function useGetV1ConfigurationsArnRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigurationsArnRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['revisions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsArnRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1KafkaVersionsKey(
  options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/kafka-versions', keyArgs] as const
}

export function useGetV1KafkaVersions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KafkaVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['kafka-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KafkaVersions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['kafka-versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KafkaVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['kafka-versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['kafka-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnNodesKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/nodes', params, keyArgs] as const
}

export function useGetV1ClustersClusterArnNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TagsResourceArnKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resourceArn}', params] as const
}

export function useGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TagsResourceArnKey() {
  return ['v1', '/v1/tags/{resourceArn}', 'POST'] as const
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterArnClientVpcConnectionsKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{clusterArn}/client-vpc-connections', params, keyArgs] as const
}

export function useGetV1ClustersClusterArnClientVpcConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnClientVpcConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          ['client-vpc-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterArnClientVpcConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterArnClientVpcConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          ['client-vpc-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VpcConnectionsKey(
  options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vpc-connections', keyArgs] as const
}

export function useGetV1VpcConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VpcConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['vpc-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VpcConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['vpc-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VpcConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['vpc-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['vpc-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnClientVpcConnectionKey() {
  return ['v1', '/v1/clusters/{clusterArn}/client-vpc-connection', 'PUT'] as const
}

export function usePutV1ClustersClusterArnClientVpcConnection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnClientVpcConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']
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
              ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.clusters>['client-vpc-connection']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          ['client-vpc-connection'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnRebootBrokerKey() {
  return ['v1', '/v1/clusters/{clusterArn}/reboot-broker', 'PUT'] as const
}

export function usePutV1ClustersClusterArnRebootBroker<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnRebootBrokerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['reboot-broker']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          ['reboot-broker'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnNodesCountKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/count', 'PUT'] as const
}

export function usePutV1ClustersClusterArnNodesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnNodesCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['count']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .nodes.count.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnNodesTypeKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/type', 'PUT'] as const
}

export function usePutV1ClustersClusterArnNodesType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnNodesTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['type']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .nodes.type.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnNodesStorageKey() {
  return ['v1', '/v1/clusters/{clusterArn}/nodes/storage', 'PUT'] as const
}

export function usePutV1ClustersClusterArnNodesStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnNodesStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.clusters>['nodes']['storage']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .nodes.storage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnConnectivityKey() {
  return ['v1', '/v1/clusters/{clusterArn}/connectivity', 'PUT'] as const
}

export function usePutV1ClustersClusterArnConnectivity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnConnectivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['connectivity']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['connectivity']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .connectivity.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnConfigurationKey() {
  return ['v1', '/v1/clusters/{clusterArn}/configuration', 'PUT'] as const
}

export function usePutV1ClustersClusterArnConfiguration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['configuration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnVersionKey() {
  return ['v1', '/v1/clusters/{clusterArn}/version', 'PUT'] as const
}

export function usePutV1ClustersClusterArnVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['version']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['version']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.clusters(params).version.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnMonitoringKey() {
  return ['v1', '/v1/clusters/{clusterArn}/monitoring', 'PUT'] as const
}

export function usePutV1ClustersClusterArnMonitoring<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnMonitoringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['monitoring']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['monitoring']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .monitoring.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ClustersClusterArnSecurityKey() {
  return ['v1', '/v1/clusters/{clusterArn}/security', 'PATCH'] as const
}

export function usePatchV1ClustersClusterArnSecurity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ClustersClusterArnSecurityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['security']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['security']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .security.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ClustersClusterArnStorageKey() {
  return ['v1', '/v1/clusters/{clusterArn}/storage', 'PUT'] as const
}

export function usePutV1ClustersClusterArnStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ClustersClusterArnStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['storage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['storage']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.clusters(params).storage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
