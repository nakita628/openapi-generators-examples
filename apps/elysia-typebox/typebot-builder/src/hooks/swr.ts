import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getMockKey() {
  return ['mock'] as const
}

export function getResendKey() {
  return ['resend'] as const
}

export function getS3Key() {
  return ['s3'] as const
}

export function getStripeKey() {
  return ['stripe'] as const
}

export function getTypebotsKey() {
  return ['typebots'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getBlockTypeKey() {
  return ['{blockType}'] as const
}

export function getGetV1TypebotsTypebotIdLinkedTypebotsKey(
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/linkedTypebots', params] as const
}

export function useGetV1TypebotsTypebotIdLinkedTypebots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdLinkedTypebotsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).linkedTypebots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdLinkedTypebots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdLinkedTypebotsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['linkedTypebots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).linkedTypebots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/inDepthData', params, keyArgs] as const
}

export function useGetV1TypebotsTypebotIdAnalyticsInDepthData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .analytics.inDepthData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdAnalyticsInDepthData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsInDepthDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['inDepthData']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .analytics.inDepthData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdAnalyticsStatsKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/analytics/stats', params, keyArgs] as const
}

export function useGetV1TypebotsTypebotIdAnalyticsStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).analytics.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdAnalyticsStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdAnalyticsStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['analytics']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).analytics.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdKey() {
  return ['v1', '/v1/workspaces/{workspaceId}/spaces/{spaceId}', 'PATCH'] as const
}

export function usePatchV1WorkspacesWorkspaceIdSpacesSpaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.v1.workspaces>['spaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkspacesWorkspaceIdSpacesSpaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.workspaces>['spaces']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workspaces(params)
          .spaces(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesKey() {
  return ['v1', '/v1/workspaces'] as const
}

export function useGetV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WorkspacesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WorkspacesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkspacesKey() {
  return ['v1', '/v1/workspaces', 'POST'] as const
}

export function usePostV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.post>[0]
      options?: Parameters<typeof client.v1.workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.post>[0]
        options?: Parameters<typeof client.v1.workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.post>[0]
            options?: Parameters<typeof client.v1.workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdKey(
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}', params] as const
}

export function useGetV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WorkspacesWorkspaceIdKey() {
  return ['v1', '/v1/workspaces/{workspaceId}', 'DELETE'] as const
}

export function useDeleteV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workspaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1WorkspacesWorkspaceIdKey() {
  return ['v1', '/v1/workspaces/{workspaceId}', 'PATCH'] as const
}

export function usePatchV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workspaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdMembersKey(
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}/members', params] as const
}

export function useGetV1WorkspacesWorkspaceIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdMembersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdInvitationsKey(
  params: Parameters<typeof client.v1.workspaces>[0],
) {
  return ['v1', '/v1/workspaces/{workspaceId}/invitations', params] as const
}

export function useGetV1WorkspacesWorkspaceIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workspaces>['invitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdInvitationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsKey(options: Parameters<typeof client.v1.typebots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots', keyArgs] as const
}

export function useGetV1Typebots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.typebots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Typebots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.typebots.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.typebots.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsKey() {
  return ['v1', '/v1/typebots', 'POST'] as const
}

export function usePostV1Typebots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.typebots.post>[0]
      options?: Parameters<typeof client.v1.typebots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.typebots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.typebots.post>[0]
        options?: Parameters<typeof client.v1.typebots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.typebots.post>[0]
            options?: Parameters<typeof client.v1.typebots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.typebots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}', params, keyArgs] as const
}

export function useGetV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TypebotsTypebotIdKey() {
  return ['v1', '/v1/typebots/{typebotId}', 'DELETE'] as const
}

export function useDeleteV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TypebotsTypebotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.typebots(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1TypebotsTypebotIdKey() {
  return ['v1', '/v1/typebots/{typebotId}', 'PATCH'] as const
}

export function usePatchV1TypebotsTypebotId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TypebotsTypebotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.typebots(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdPublishKey() {
  return ['v1', '/v1/typebots/{typebotId}/publish', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.typebots(params).publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdUnpublishKey() {
  return ['v1', '/v1/typebots/{typebotId}/unpublish', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdUnpublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['unpublish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['unpublish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .unpublish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdPublishedTypebotKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/publishedTypebot', params, keyArgs] as const
}

export function useGetV1TypebotsTypebotIdPublishedTypebot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdPublishedTypebotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).publishedTypebot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdPublishedTypebot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdPublishedTypebotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['publishedTypebot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).publishedTypebot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsImportKey() {
  return ['v1', '/v1/typebots/import', 'POST'] as const
}

export function usePostV1TypebotsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.typebots.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.typebots.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.typebots.import.post>[0]
      options?: Parameters<typeof client.v1.typebots.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.typebots.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.typebots.import.post>[0]
        options?: Parameters<typeof client.v1.typebots.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.typebots.import.post>[0]
            options?: Parameters<typeof client.v1.typebots.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.typebots.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdWebhookBlocksKey(
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks', params] as const
}

export function useGetV1TypebotsTypebotIdWebhookBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).webhookBlocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdWebhookBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).webhookBlocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
) {
  return [
    'v1',
    '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/getResultExample',
    params,
    params2,
  ] as const
}

export function useGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.typebots>['webhookBlocks']
        >['getResultExample']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['getResultExample']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['getResultExample']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['getResultExample']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .webhookBlocks(params2)
          .getResultExample.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExample<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.typebots>['webhookBlocks']
        >['getResultExample']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['getResultExample']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['getResultExample']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['getResultExample']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .webhookBlocks(params2)
          .getResultExample.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeKey() {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/subscribe', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['subscribe']['post']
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
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['subscribe']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['subscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .webhookBlocks(params2)
          .subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeKey() {
  return ['v1', '/v1/typebots/{typebotId}/webhookBlocks/{blockId}/unsubscribe', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['webhookBlocks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['unsubscribe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.typebots>['webhookBlocks']
            >['unsubscribe']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.typebots>['webhookBlocks']>['unsubscribe']['post']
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
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['unsubscribe']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.typebots>['webhookBlocks']
              >['unsubscribe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .webhookBlocks(params2)
          .unsubscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsKey(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/typebots/{typebotId}/results', params, keyArgs] as const
}

export function useGetV1TypebotsTypebotIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TypebotsTypebotIdResultsKey() {
  return ['v1', '/v1/typebots/{typebotId}/results', 'DELETE'] as const
}

export function useDeleteV1TypebotsTypebotIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TypebotsTypebotIdResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['results']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.typebots>['results']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .results.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}', params, params2] as const
}

export function useGetV1TypebotsTypebotIdResultsResultId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).results(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).results(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}/transcript', params, params2] as const
}

export function useGetV1TypebotsTypebotIdResultsResultIdTranscript<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .results(params2)
          .transcript.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultIdTranscript<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdTranscriptKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.typebots>['results']>['transcript']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .results(params2)
          .transcript.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdResultsResultIdLogsKey(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/results/{resultId}/logs', params, params2] as const
}

export function useGetV1TypebotsTypebotIdResultsResultIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .results(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdResultsResultIdLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  params2: Parameters<ReturnType<typeof client.v1.typebots>['results']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdResultsResultIdLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.typebots>['results']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .typebots(params)
          .results(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
) {
  return [
    'typebots',
    '/typebots/{typebotId}/results/{resultId}/blocks/{blockId}/{fileName}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .results(params2)
          .blocks(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['results']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdResultsResultIdBlocksBlockIdFileNameKey(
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
              ReturnType<ReturnType<ReturnType<typeof client.typebots>['results']>['blocks']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .results(params2)
          .blocks(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ThemeTemplatesKey(
  options: Parameters<typeof client.v1.themeTemplates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/themeTemplates', keyArgs] as const
}

export function useGetV1ThemeTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.themeTemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThemeTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.themeTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ThemeTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.themeTemplates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ThemeTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.themeTemplates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.themeTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ThemeTemplatesThemeTemplateIdKey() {
  return ['v1', '/v1/themeTemplates/{themeTemplateId}', 'PUT'] as const
}

export function usePutV1ThemeTemplatesThemeTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.themeTemplates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ThemeTemplatesThemeTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.themeTemplates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ThemeTemplatesThemeTemplateIdKey() {
  return ['v1', '/v1/themeTemplates/{themeTemplateId}', 'DELETE'] as const
}

export function useDeleteV1ThemeTemplatesThemeTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.themeTemplates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ThemeTemplatesThemeTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.themeTemplates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.themeTemplates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.themeTemplates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TypebotsTypebotIdCollaboratorsKey(
  params: Parameters<typeof client.v1.typebots>[0],
) {
  return ['v1', '/v1/typebots/{typebotId}/collaborators', params] as const
}

export function useGetV1TypebotsTypebotIdCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TypebotsTypebotIdCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.typebots>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TypebotsTypebotIdCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.typebots(params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CustomDomainsKey(
  options: Parameters<(typeof client.v1)['custom-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-domains', keyArgs] as const
}

export function useGetV1CustomDomains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['custom-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomDomains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['custom-domains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['custom-domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['custom-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CustomDomainsKey() {
  return ['v1', '/v1/custom-domains', 'POST'] as const
}

export function usePostV1CustomDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['custom-domains']['post']>[0]
      options?: Parameters<(typeof client.v1)['custom-domains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['custom-domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['custom-domains']['post']>[0]
        options?: Parameters<(typeof client.v1)['custom-domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['custom-domains']['post']>[0]
            options?: Parameters<(typeof client.v1)['custom-domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['custom-domains'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1CustomDomainsNameKey() {
  return ['v1', '/v1/custom-domains/{name}', 'DELETE'] as const
}

export function useDeleteV1CustomDomainsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CustomDomainsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['custom-domains'](params).delete(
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

export function getGetV1CustomDomainsNameVerifyKey(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-domains/{name}/verify', params, keyArgs] as const
}

export function useGetV1CustomDomainsNameVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsNameVerifyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['custom-domains'](params).verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomDomainsNameVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomDomainsNameVerifyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-domains']>['verify']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['custom-domains'](params).verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WhatsappPreviewWebhookKey(
  options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/whatsapp/preview/webhook', keyArgs] as const
}

export function useGetV1WhatsappPreviewWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WhatsappPreviewWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whatsapp.preview.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WhatsappPreviewWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.whatsapp.preview.webhook.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WhatsappPreviewWebhookKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whatsapp.preview.webhook.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WhatsappPreviewWebhookKey() {
  return ['v1', '/v1/whatsapp/preview/webhook', 'POST'] as const
}

export function usePostV1WhatsappPreviewWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[0]
      options?: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WhatsappPreviewWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.whatsapp.preview.webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[0]
        options?: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[0]
            options?: Parameters<typeof client.v1.whatsapp.preview.webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.whatsapp.preview.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdWhatsappStartPreviewKey() {
  return ['v1', '/v1/typebots/{typebotId}/whatsapp/start-preview', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdWhatsappStartPreview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdWhatsappStartPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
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
              ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.typebots>['whatsapp']['start-preview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .whatsapp['start-preview'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
) {
  return ['typebots', '/typebots/{typebotId}/whatsapp/media/{mediaId}', params, params2] as const
}

export function useGetTypebotsTypebotIdWhatsappMediaMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .whatsapp.media(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdWhatsappMediaMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .whatsapp.media(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
) {
  return [
    'typebots',
    '/typebots/{typebotId}/whatsapp/media/preview/{mediaId}',
    params,
    params2,
  ] as const
}

export function useGetTypebotsTypebotIdWhatsappMediaPreviewMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .whatsapp.media.preview(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTypebotsTypebotIdWhatsappMediaPreviewMediaId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.typebots>[0],
  params2: Parameters<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTypebotsTypebotIdWhatsappMediaPreviewMediaIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.typebots>['whatsapp']['media']['preview']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .typebots(params)
          .whatsapp.media.preview(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FoldersFolderIdKey(
  params: Parameters<typeof client.v1.folders>[0],
  options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders/{folderId}', params, keyArgs] as const
}

export function useGetV1FoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersFolderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1FoldersFolderIdKey() {
  return ['v1', '/v1/folders/{folderId}', 'DELETE'] as const
}

export function useDeleteV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1FoldersFolderIdKey() {
  return ['v1', '/v1/folders/{folderId}', 'PATCH'] as const
}

export function usePatchV1FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1FoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.folders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FoldersKey(options: Parameters<typeof client.v1.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders', keyArgs] as const
}

export function useGetV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FoldersKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function usePostV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.folders.post>[0]
      options?: Parameters<typeof client.v1.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.folders.post>[0]
        options?: Parameters<typeof client.v1.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.folders.post>[0]
            options?: Parameters<typeof client.v1.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailsUnsubscribeKey() {
  return ['emails', '/emails/unsubscribe', 'POST'] as const
}

export function usePostEmailsUnsubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.emails.unsubscribe.post>[0]
      options?: Parameters<typeof client.emails.unsubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailsUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.emails.unsubscribe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.emails.unsubscribe.post>[0]
        options?: Parameters<typeof client.emails.unsubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.emails.unsubscribe.post>[0]
            options?: Parameters<typeof client.emails.unsubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.emails.unsubscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailsUnsubscribeResubscribeKey() {
  return ['emails', '/emails/unsubscribe/resubscribe', 'POST'] as const
}

export function usePostEmailsUnsubscribeResubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[0]
      options?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailsUnsubscribeResubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.emails.unsubscribe.resubscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[0]
        options?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[0]
            options?: Parameters<typeof client.emails.unsubscribe.resubscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.emails.unsubscribe.resubscribe.post(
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

export function getPatchV1UsersMeKey() {
  return ['v1', '/v1/users/me', 'PATCH'] as const
}

export function usePatchV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.me.patch>[0]
      options?: Parameters<typeof client.v1.users.me.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1UsersMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.users.me.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.me.patch>[0]
        options?: Parameters<typeof client.v1.users.me.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.me.patch>[0]
            options?: Parameters<typeof client.v1.users.me.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.me.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersMeApiTokensKey() {
  return ['v1', '/v1/users/me/api-tokens'] as const
}

export function useGetV1UsersMeApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeApiTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersMeApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.users.me)['api-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeApiTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersMeApiTokensKey() {
  return ['v1', '/v1/users/me/api-tokens', 'POST'] as const
}

export function usePostV1UsersMeApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[0]
      options?: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersMeApiTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.users.me)['api-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[0]
        options?: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[0]
            options?: Parameters<(typeof client.v1.users.me)['api-tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.me['api-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersMeApiTokensTokenIdKey() {
  return ['v1', '/v1/users/me/api-tokens/{tokenId}', 'DELETE'] as const
}

export function useDeleteV1UsersMeApiTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.users.me)['api-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersMeApiTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.users.me)['api-tokens']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.me['api-tokens'](params).delete(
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

export function getPostMockFailKey() {
  return ['mock', '/mock/fail', 'POST'] as const
}

export function usePostMockFail<
  TError = Exclude<Awaited<ReturnType<typeof client.mock.fail.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mock.fail.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.mock.fail.post>[0]
      options?: Parameters<typeof client.mock.fail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMockFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mock.fail.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.mock.fail.post>[0]
        options?: Parameters<typeof client.mock.fail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.mock.fail.post>[0]
            options?: Parameters<typeof client.mock.fail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mock.fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMockMirrorBodyKey() {
  return ['mock', '/mock/mirror-body', 'POST'] as const
}

export function usePostMockMirrorBody<
  TError = Exclude<Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.mock)['mirror-body']['post']>[0]
      options?: Parameters<(typeof client.mock)['mirror-body']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMockMirrorBodyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.mock)['mirror-body']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.mock)['mirror-body']['post']>[0]
        options?: Parameters<(typeof client.mock)['mirror-body']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.mock)['mirror-body']['post']>[0]
            options?: Parameters<(typeof client.mock)['mirror-body']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mock['mirror-body'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetS3PrivateRestKey(params: Parameters<typeof client.s3.private>[0]) {
  return ['s3', '/s3/private/{rest}', params] as const
}

export function useGetS3PrivateRest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.s3.private>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3PrivateRestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.s3.private(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetS3PrivateRest<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.s3.private>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.s3.private>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3PrivateRestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.s3.private>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.s3.private(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3GenerateUploadUrlKey() {
  return ['v3', '/v3/generate-upload-url', 'POST'] as const
}

export function usePostV3GenerateUploadUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v3)['generate-upload-url']['post']>[0]
      options?: Parameters<(typeof client.v3)['generate-upload-url']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3GenerateUploadUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v3)['generate-upload-url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v3)['generate-upload-url']['post']>[0]
        options?: Parameters<(typeof client.v3)['generate-upload-url']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v3)['generate-upload-url']['post']>[0]
            options?: Parameters<(typeof client.v3)['generate-upload-url']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3['generate-upload-url'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCredentialsGoogleSheetsConsentUrlKey(
  options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/google-sheets/consent-url', keyArgs] as const
}

export function useGetCredentialsGoogleSheetsConsentUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsConsentUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['google-sheets']['consent-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialsGoogleSheetsConsentUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['google-sheets']['consent-url']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsConsentUrlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['consent-url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['google-sheets']['consent-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCredentialsGoogleSheetsCallbackKey(
  options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/google-sheets/callback', keyArgs] as const
}

export function useGetCredentialsGoogleSheetsCallback<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['google-sheets'].callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredentialsGoogleSheetsCallback<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.credentials)['google-sheets']['callback']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCredentialsGoogleSheetsCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.credentials)['google-sheets']['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.credentials['google-sheets'].callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostResendWebhookKey() {
  return ['resend', '/resend/webhook', 'POST'] as const
}

export function usePostResendWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.resend.webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resend.webhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resend.webhook.post>[0]
      options: Parameters<typeof client.resend.webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResendWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resend.webhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resend.webhook.post>[0]
        options: Parameters<typeof client.resend.webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resend.webhook.post>[0]
            options: Parameters<typeof client.resend.webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resend.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SessionsSessionIdContinueChatKey() {
  return ['v1', '/v1/sessions/{sessionId}/continueChat', 'POST'] as const
}

export function usePostV1SessionsSessionIdContinueChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SessionsSessionIdContinueChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['continueChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sessions>['continueChat']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sessions(params)
          .continueChat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TypebotsTypebotIdPreviewStartChatKey() {
  return ['v1', '/v1/typebots/{typebotId}/preview/startChat', 'POST'] as const
}

export function usePostV1TypebotsTypebotIdPreviewStartChat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.typebots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TypebotsTypebotIdPreviewStartChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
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
              ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.typebots>['preview']['startChat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .typebots(params)
          .preview.startChat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateSlugPreviewStartChatKey() {
  return ['v1', '/v1/templates/{templateSlug}/preview/startChat', 'POST'] as const
}

export function usePostV1TemplatesTemplateSlugPreviewStartChat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateSlugPreviewStartChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['preview']['startChat']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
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
              ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.templates>['preview']['startChat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .templates(params)
          .preview.startChat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBlockTypeOauthAuthorizeKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{blockType}', '/{blockType}/oauth/authorize', params, keyArgs] as const
}

export function useGetBlockTypeOauthAuthorize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockTypeOauthAuthorizeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBlockTypeOauthAuthorize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['oauth']['authorize']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBlockTypeOauthAuthorizeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['oauth']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStripeWebhookKey() {
  return ['stripe', '/stripe/webhook', 'POST'] as const
}

export function usePostStripeWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.stripe.webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.stripe.webhook.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stripe.webhook.post>[0]
      options: Parameters<typeof client.stripe.webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStripeWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.stripe.webhook.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stripe.webhook.post>[0]
        options: Parameters<typeof client.stripe.webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stripe.webhook.post>[0]
            options: Parameters<typeof client.stripe.webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stripe.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BillingUsageKey(
  options: Parameters<typeof client.v1.billing.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/usage', keyArgs] as const
}

export function useGetV1BillingUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.billing.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.usage.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.billing.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.billing.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BillingInvoicesKey(
  options: Parameters<typeof client.v1.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/invoices', keyArgs] as const
}

export function useGetV1BillingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.billing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.billing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.billing.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
