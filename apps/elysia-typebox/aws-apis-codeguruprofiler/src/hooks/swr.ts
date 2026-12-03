import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getInternalKey() {
  return ['internal'] as const
}

export function getProfilingGroupsKey() {
  return ['profilingGroups'] as const
}

export function getProfilingGroupsClientTokenKey() {
  return ['profilingGroups#clientToken'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetProfilingGroupsProfilingGroupNameNotificationConfigurationKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    params,
  ] as const
}

export function useGetProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameNotificationConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .profilingGroups(params)
          .notificationConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameNotificationConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .profilingGroups(params)
          .notificationConfiguration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProfilingGroupsProfilingGroupNameNotificationConfigurationKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration',
    'POST',
  ] as const
}

export function usePostProfilingGroupsProfilingGroupNameNotificationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfilingGroupsProfilingGroupNameNotificationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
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
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          .notificationConfiguration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProfilingGroupsProfilingGroupNameFramesMetricsKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/frames/-/metrics',
    'POST',
  ] as const
}

export function usePostProfilingGroupsProfilingGroupNameFramesMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfilingGroupsProfilingGroupNameFramesMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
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
              ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.profilingGroups>['frames']['-']['metrics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          .frames['-'].metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProfilingGroupsProfilingGroupNameConfigureAgentKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/configureAgent',
    'POST',
  ] as const
}

export function usePostProfilingGroupsProfilingGroupNameConfigureAgent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfilingGroupsProfilingGroupNameConfigureAgentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.profilingGroups>['configureAgent']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.profilingGroups>['configureAgent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          .configureAgent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProfilingGroupsClientTokenKey() {
  return ['profilingGroups#clientToken', '/profilingGroups#clientToken', 'POST'] as const
}

export function usePostProfilingGroupsClientToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[0]
      options: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfilingGroupsClientTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['profilingGroups#clientToken']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[0]
        options: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[0]
            options: Parameters<(typeof client)['profilingGroups#clientToken']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['profilingGroups#clientToken'].post(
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

export function getGetProfilingGroupsProfilingGroupNameKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', params] as const
}

export function useGetProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProfilingGroupsProfilingGroupNameKey() {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', 'PUT'] as const
}

export function usePutProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.profilingGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProfilingGroupsProfilingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.profilingGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.profilingGroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.profilingGroups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.profilingGroups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProfilingGroupsProfilingGroupNameKey() {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}', 'DELETE'] as const
}

export function useDeleteProfilingGroupsProfilingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProfilingGroupsProfilingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.profilingGroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.profilingGroups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternalFindingsReportsKey(
  options?: Parameters<typeof client.internal.findingsReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal', '/internal/findingsReports', keyArgs] as const
}

export function useGetInternalFindingsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.findingsReports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.internal.findingsReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalFindingsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal.findingsReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalFindingsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.findingsReports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.internal.findingsReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalFindingsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.internal.findingsReports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal.findingsReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProfilingGroupsProfilingGroupNamePolicyKey(
  params: Parameters<typeof client.profilingGroups>[0],
) {
  return ['profilingGroups', '/profilingGroups/{profilingGroupName}/policy', params] as const
}

export function useGetProfilingGroupsProfilingGroupNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNamePolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroupsProfilingGroupNamePolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['policy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNamePolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProfilingGroupsProfilingGroupNameProfileKey(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profile',
    params,
    keyArgs,
  ] as const
}

export function useGetProfilingGroupsProfilingGroupNameProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameProfileKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroupsProfilingGroupNameProfile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profilingGroups>['profile']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameProfileKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profilingGroups>['profile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups(params).profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeKey(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/recommendations#endTime&startTime',
    params,
    keyArgs,
  ] as const
}

export function useGetInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.internal.profilingGroups
            >['recommendations#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeKey(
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
              typeof client.internal.profilingGroups
            >['recommendations#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal
          .profilingGroups(params)
          ['recommendations#endTime&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['recommendations#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.internal.profilingGroups
            >['recommendations#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['recommendations#endTime&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeKey(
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
              typeof client.internal.profilingGroups
            >['recommendations#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal
          .profilingGroups(params)
          ['recommendations#endTime&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeKey(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/findingsReports#endTime&startTime',
    params,
    keyArgs,
  ] as const
}

export function useGetInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.internal.profilingGroups
            >['findingsReports#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeKey(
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
              typeof client.internal.profilingGroups
            >['findingsReports#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal
          .profilingGroups(params)
          ['findingsReports#endTime&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.internal.profilingGroups
        >['findingsReports#endTime&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.internal.profilingGroups
            >['findingsReports#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.internal.profilingGroups>['findingsReports#endTime&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeKey(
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
              typeof client.internal.profilingGroups
            >['findingsReports#endTime&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.internal
          .profilingGroups(params)
          ['findingsReports#endTime&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeKey(
  params: Parameters<typeof client.profilingGroups>[0],
  options: Parameters<
    ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/profileTimes#endTime&period&startTime',
    params,
    keyArgs,
  ] as const
}

export function useGetProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.profilingGroups
            >['profileTimes#endTime&period&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeKey(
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
              typeof client.profilingGroups
            >['profileTimes#endTime&period&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .profilingGroups(params)
          ['profileTimes#endTime&period&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.profilingGroups
            >['profileTimes#endTime&period&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.profilingGroups>['profileTimes#endTime&period&startTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeKey(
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
              typeof client.profilingGroups
            >['profileTimes#endTime&period&startTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .profilingGroups(params)
          ['profileTimes#endTime&period&startTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProfilingGroupsKey(
  options?: Parameters<typeof client.profilingGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profilingGroups', '/profilingGroups', keyArgs] as const
}

export function useGetProfilingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.profilingGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.profilingGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.profilingGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.profilingGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profilingGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/agentProfile#Content-Type',
    'POST',
  ] as const
}

export function usePostProfilingGroupsProfilingGroupNameAgentProfileContentType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProfilingGroupsProfilingGroupNameAgentProfileContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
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
              ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.profilingGroups>['agentProfile#Content-Type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          ['agentProfile#Content-Type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProfilingGroupsProfilingGroupNamePolicyActionGroupKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/policy/{actionGroup}',
    'PUT',
  ] as const
}

export function usePutProfilingGroupsProfilingGroupNamePolicyActionGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProfilingGroupsProfilingGroupNamePolicyActionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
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
              ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.profilingGroups>['policy']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          .policy(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdKey() {
  return [
    'profilingGroups',
    '/profilingGroups/{profilingGroupName}/notificationConfiguration/{channelId}',
    'DELETE',
  ] as const
}

export function useDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.profilingGroups>['notificationConfiguration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.profilingGroups>['notificationConfiguration']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.profilingGroups>['notificationConfiguration']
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
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.profilingGroups>['notificationConfiguration']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.profilingGroups>['notificationConfiguration']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .profilingGroups(params)
          .notificationConfiguration(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackKey() {
  return [
    'internal',
    '/internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback',
    'POST',
  ] as const
}

export function usePostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.internal.profilingGroups>['anomalies']
        >['feedback']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.internal.profilingGroups>[0],
  params2: Parameters<ReturnType<typeof client.internal.profilingGroups>['anomalies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.internal.profilingGroups>['anomalies']
            >['feedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.internal.profilingGroups>['anomalies']
          >['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.internal.profilingGroups>['anomalies']
          >['feedback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.internal.profilingGroups>['anomalies']
            >['feedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.internal.profilingGroups>['anomalies']
          >['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.internal.profilingGroups>['anomalies']
          >['feedback']['post']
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
                ReturnType<typeof client.internal.profilingGroups>['anomalies']
              >['feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.internal.profilingGroups>['anomalies']
              >['feedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.internal
          .profilingGroups(params)
          .anomalies(params2)
          .feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
