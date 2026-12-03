import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getJobtemplatesKey() {
  return ['jobtemplates'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getVirtualclustersKey() {
  return ['virtualclusters'] as const
}

export function getGetVirtualclustersVirtualClusterIdJobrunsJobRunIdKey(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    params,
    params2,
  ] as const
}

export function useGetVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdJobrunsJobRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .virtualclusters(params)
          .jobruns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdJobrunsJobRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .virtualclusters(params)
          .jobruns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    'DELETE',
  ] as const
}

export function useDeleteVirtualclustersVirtualClusterIdJobrunsJobRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualclustersVirtualClusterIdJobrunsJobRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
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
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .virtualclusters(params)
          .jobruns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobtemplatesKey(options?: Parameters<typeof client.jobtemplates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobtemplates', '/jobtemplates', keyArgs] as const
}

export function useGetJobtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobtemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobtemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobtemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jobtemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobtemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostJobtemplatesKey() {
  return ['jobtemplates', '/jobtemplates', 'POST'] as const
}

export function usePostJobtemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.jobtemplates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.jobtemplates.post>[0]
      options?: Parameters<typeof client.jobtemplates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobtemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.jobtemplates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.jobtemplates.post>[0]
        options?: Parameters<typeof client.jobtemplates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.jobtemplates.post>[0]
            options?: Parameters<typeof client.jobtemplates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobtemplates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualclustersVirtualClusterIdEndpointsKey(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints',
    params,
    keyArgs,
  ] as const
}

export function useGetVirtualclustersVirtualClusterIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclustersVirtualClusterIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualclustersVirtualClusterIdEndpointsKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/endpoints', 'POST'] as const
}

export function usePostVirtualclustersVirtualClusterIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualclustersVirtualClusterIdEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .virtualclusters(params)
          .endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualclustersKey(
  options?: Parameters<typeof client.virtualclusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualclusters', '/virtualclusters', keyArgs] as const
}

export function useGetVirtualclusters<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualclusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclusters<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualclusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.virtualclusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualclustersKey() {
  return ['virtualclusters', '/virtualclusters', 'POST'] as const
}

export function usePostVirtualclusters<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualclusters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.virtualclusters.post>[0]
      options?: Parameters<typeof client.virtualclusters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualclustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.virtualclusters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.virtualclusters.post>[0]
        options?: Parameters<typeof client.virtualclusters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.virtualclusters.post>[0]
            options?: Parameters<typeof client.virtualclusters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualclusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobtemplatesTemplateIdKey(params: Parameters<typeof client.jobtemplates>[0]) {
  return ['jobtemplates', '/jobtemplates/{templateId}', params] as const
}

export function useGetJobtemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobtemplates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobtemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobtemplates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobtemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobtemplates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobtemplates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobtemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobtemplates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteJobtemplatesTemplateIdKey() {
  return ['jobtemplates', '/jobtemplates/{templateId}', 'DELETE'] as const
}

export function useDeleteJobtemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobtemplates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteJobtemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobtemplates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobtemplates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobtemplates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualclustersVirtualClusterIdEndpointsEndpointIdKey(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
) {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    params,
    params2,
  ] as const
}

export function useGetVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .virtualclusters(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .virtualclusters(params)
          .endpoints(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdKey() {
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    'DELETE',
  ] as const
}

export function useDeleteVirtualclustersVirtualClusterIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  params2: Parameters<ReturnType<typeof client.virtualclusters>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualclustersVirtualClusterIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.virtualclusters>['endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .virtualclusters(params)
          .endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualclustersVirtualClusterIdKey(
  params: Parameters<typeof client.virtualclusters>[0],
) {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', params] as const
}

export function useGetVirtualclustersVirtualClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclustersVirtualClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteVirtualclustersVirtualClusterIdKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}', 'DELETE'] as const
}

export function useDeleteVirtualclustersVirtualClusterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualclustersVirtualClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualclusters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualclustersVirtualClusterIdJobrunsKey(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'virtualclusters',
    '/virtualclusters/{virtualClusterId}/jobruns',
    params,
    keyArgs,
  ] as const
}

export function useGetVirtualclustersVirtualClusterIdJobruns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdJobrunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).jobruns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualclustersVirtualClusterIdJobruns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualclustersVirtualClusterIdJobrunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualclusters(params).jobruns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualclustersVirtualClusterIdJobrunsKey() {
  return ['virtualclusters', '/virtualclusters/{virtualClusterId}/jobruns', 'POST'] as const
}

export function usePostVirtualclustersVirtualClusterIdJobruns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualclusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualclustersVirtualClusterIdJobrunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualclusters>['jobruns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.virtualclusters>['jobruns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .virtualclusters(params)
          .jobruns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
