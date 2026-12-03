import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAnomaliesKey() {
  return ['anomalies'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getCostEstimationKey() {
  return ['cost-estimation'] as const
}

export function getEventSourcesKey() {
  return ['event-sources'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getListLogAnomaliesKey() {
  return ['list-log-anomalies'] as const
}

export function getMonitoredResourcesKey() {
  return ['monitoredResources'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getResourceCollectionsKey() {
  return ['resource-collections'] as const
}

export function getServiceIntegrationsKey() {
  return ['service-integrations'] as const
}

export function getPutChannelsKey() {
  return ['channels', '/channels', 'PUT'] as const
}

export function usePutChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.put>[0]
      options?: Parameters<typeof client.channels.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.put>[0]
        options?: Parameters<typeof client.channels.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.put>[0]
            options?: Parameters<typeof client.channels.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChannelsKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.post>[0]
        options?: Parameters<typeof client.channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInsightsIdKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{Id}', params, keyArgs] as const
}

export function useGetInsightsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteInsightsIdKey() {
  return ['insights', '/insights/{Id}', 'DELETE'] as const
}

export function useDeleteInsightsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInsightsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.insights(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsHealthKey() {
  return ['accounts', '/accounts/health'] as const
}

export function useGetAccountsHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsOverviewKey() {
  return ['accounts', '/accounts/overview', 'POST'] as const
}

export function usePostAccountsOverview<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.overview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.overview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.overview.post>[0]
      options?: Parameters<typeof client.accounts.overview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsOverviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.overview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.overview.post>[0]
        options?: Parameters<typeof client.accounts.overview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.overview.post>[0]
            options?: Parameters<typeof client.accounts.overview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.overview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnomaliesIdKey(
  params: Parameters<typeof client.anomalies>[0],
  options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anomalies', '/anomalies/{Id}', params, keyArgs] as const
}

export function useGetAnomaliesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anomalies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnomaliesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anomalies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnomaliesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anomalies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.anomalies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnomaliesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anomalies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEventSourcesKey() {
  return ['event-sources', '/event-sources', 'PUT'] as const
}

export function usePutEventSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['event-sources']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['event-sources']['put']>[0]
      options?: Parameters<(typeof client)['event-sources']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEventSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['event-sources']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['event-sources']['put']>[0]
        options?: Parameters<(typeof client)['event-sources']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['event-sources']['put']>[0]
            options?: Parameters<(typeof client)['event-sources']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['event-sources'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventSourcesKey() {
  return ['event-sources', '/event-sources', 'POST'] as const
}

export function usePostEventSources<
  TError = Exclude<Awaited<ReturnType<(typeof client)['event-sources']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['event-sources']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['event-sources']['post']>[0]
      options?: Parameters<(typeof client)['event-sources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['event-sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['event-sources']['post']>[0]
        options?: Parameters<(typeof client)['event-sources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['event-sources']['post']>[0]
            options?: Parameters<(typeof client)['event-sources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['event-sources'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFeedbackKey() {
  return ['feedback', '/feedback', 'PUT'] as const
}

export function usePutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.feedback.put>[0]
      options?: Parameters<typeof client.feedback.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.feedback.put>[0]
        options?: Parameters<typeof client.feedback.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.feedback.put>[0]
            options?: Parameters<typeof client.feedback.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.feedback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFeedbackKey() {
  return ['feedback', '/feedback', 'POST'] as const
}

export function usePostFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.feedback.post>[0]
      options?: Parameters<typeof client.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.feedback.post>[0]
        options?: Parameters<typeof client.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.feedback.post>[0]
            options?: Parameters<typeof client.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationHealthKey() {
  return ['organization', '/organization/health', 'POST'] as const
}

export function usePostOrganizationHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.health.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.health.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.health.post>[0]
      options?: Parameters<typeof client.organization.health.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationHealthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organization.health.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.health.post>[0]
        options?: Parameters<typeof client.organization.health.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.health.post>[0]
            options?: Parameters<typeof client.organization.health.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.health.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationOverviewKey() {
  return ['organization', '/organization/overview', 'POST'] as const
}

export function usePostOrganizationOverview<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.overview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.overview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.overview.post>[0]
      options?: Parameters<typeof client.organization.overview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationOverviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization.overview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.overview.post>[0]
        options?: Parameters<typeof client.organization.overview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.overview.post>[0]
            options?: Parameters<typeof client.organization.overview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.overview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationHealthResourceCollectionKey() {
  return ['organization', '/organization/health/resource-collection', 'POST'] as const
}

export function usePostOrganizationHealthResourceCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.organization.health)['resource-collection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.organization.health)['resource-collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.organization.health)['resource-collection']['post']>[0]
      options?: Parameters<(typeof client.organization.health)['resource-collection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationHealthResourceCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.organization.health)['resource-collection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.organization.health)['resource-collection']['post']>[0]
        options?: Parameters<(typeof client.organization.health)['resource-collection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.organization.health)['resource-collection']['post']>[0]
            options?: Parameters<
              (typeof client.organization.health)['resource-collection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.health['resource-collection'].post(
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

export function getGetAccountsHealthResourceCollectionResourceCollectionTypeKey(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: Parameters<
    ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'accounts',
    '/accounts/health/resource-collection/{ResourceCollectionType}',
    params,
    keyArgs,
  ] as const
}

export function useGetAccountsHealthResourceCollectionResourceCollectionType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsHealthResourceCollectionResourceCollectionTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounts.health['resource-collection'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsHealthResourceCollectionResourceCollectionType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.accounts.health)['resource-collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.accounts.health)['resource-collection']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsHealthResourceCollectionResourceCollectionTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.accounts.health)['resource-collection']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.accounts.health['resource-collection'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServiceIntegrationsKey() {
  return ['service-integrations', '/service-integrations'] as const
}

export function useGetServiceIntegrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-integrations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceIntegrationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-integrations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceIntegrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-integrations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceIntegrationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['service-integrations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-integrations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutServiceIntegrationsKey() {
  return ['service-integrations', '/service-integrations', 'PUT'] as const
}

export function usePutServiceIntegrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['service-integrations']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-integrations']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['service-integrations']['put']>[0]
      options?: Parameters<(typeof client)['service-integrations']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutServiceIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['service-integrations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['service-integrations']['put']>[0]
        options?: Parameters<(typeof client)['service-integrations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['service-integrations']['put']>[0]
            options?: Parameters<(typeof client)['service-integrations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['service-integrations'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCostEstimationKey(
  options?: Parameters<(typeof client)['cost-estimation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost-estimation', '/cost-estimation', keyArgs] as const
}

export function useGetCostEstimation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cost-estimation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostEstimationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cost-estimation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCostEstimation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cost-estimation']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostEstimationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cost-estimation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cost-estimation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCostEstimationKey() {
  return ['cost-estimation', '/cost-estimation', 'PUT'] as const
}

export function usePutCostEstimation<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['cost-estimation']['put']>[0]
      options?: Parameters<(typeof client)['cost-estimation']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCostEstimationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cost-estimation']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['cost-estimation']['put']>[0]
        options?: Parameters<(typeof client)['cost-estimation']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['cost-estimation']['put']>[0]
            options?: Parameters<(typeof client)['cost-estimation']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cost-estimation'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourceCollectionsResourceCollectionTypeKey(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'resource-collections',
    '/resource-collections/{ResourceCollectionType}',
    params,
    keyArgs,
  ] as const
}

export function useGetResourceCollectionsResourceCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourceCollectionsResourceCollectionTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['resource-collections'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourceCollectionsResourceCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-collections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['resource-collections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourceCollectionsResourceCollectionTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-collections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['resource-collections'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnomaliesInsightInsightIdKey() {
  return ['anomalies', '/anomalies/insight/{InsightId}', 'POST'] as const
}

export function usePostAnomaliesInsightInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anomalies.insight>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[0]
        options?: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnomaliesInsightInsightIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.anomalies.insight>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[0]
        options?: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[0]
            options?: Parameters<ReturnType<typeof client.anomalies.insight>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anomalies.insight(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListLogAnomaliesKey() {
  return ['list-log-anomalies', '/list-log-anomalies', 'POST'] as const
}

export function usePostListLogAnomalies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['list-log-anomalies']['post']>[0]
      options?: Parameters<(typeof client)['list-log-anomalies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListLogAnomaliesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['list-log-anomalies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['list-log-anomalies']['post']>[0]
        options?: Parameters<(typeof client)['list-log-anomalies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['list-log-anomalies']['post']>[0]
            options?: Parameters<(typeof client)['list-log-anomalies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['list-log-anomalies'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsKey() {
  return ['events', '/events', 'POST'] as const
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.post>[0]
        options?: Parameters<typeof client.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightsKey() {
  return ['insights', '/insights', 'POST'] as const
}

export function usePostInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.insights.post>[0]
      options?: Parameters<typeof client.insights.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.insights.post>[0]
        options?: Parameters<typeof client.insights.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.insights.post>[0]
            options?: Parameters<typeof client.insights.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.insights.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMonitoredResourcesKey() {
  return ['monitoredResources', '/monitoredResources', 'POST'] as const
}

export function usePostMonitoredResources<
  TError = Exclude<Awaited<ReturnType<typeof client.monitoredResources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitoredResources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.monitoredResources.post>[0]
      options?: Parameters<typeof client.monitoredResources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitoredResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.monitoredResources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.monitoredResources.post>[0]
        options?: Parameters<typeof client.monitoredResources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.monitoredResources.post>[0]
            options?: Parameters<typeof client.monitoredResources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitoredResources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationInsightsKey() {
  return ['organization', '/organization/insights', 'POST'] as const
}

export function usePostOrganizationInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.insights.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.insights.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.insights.post>[0]
      options?: Parameters<typeof client.organization.insights.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationInsightsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization.insights.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.insights.post>[0]
        options?: Parameters<typeof client.organization.insights.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.insights.post>[0]
            options?: Parameters<typeof client.organization.insights.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.insights.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecommendationsKey() {
  return ['recommendations', '/recommendations', 'POST'] as const
}

export function usePostRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recommendations.post>[0]
      options?: Parameters<typeof client.recommendations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.recommendations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recommendations.post>[0]
        options?: Parameters<typeof client.recommendations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recommendations.post>[0]
            options?: Parameters<typeof client.recommendations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recommendations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelsIdKey() {
  return ['channels', '/channels/{Id}', 'DELETE'] as const
}

export function useDeleteChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInsightsSearchKey() {
  return ['insights', '/insights/search', 'POST'] as const
}

export function usePostInsightsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.insights.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.insights.search.post>[0]
      options?: Parameters<typeof client.insights.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInsightsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.insights.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.insights.search.post>[0]
        options?: Parameters<typeof client.insights.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.insights.search.post>[0]
            options?: Parameters<typeof client.insights.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.insights.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationInsightsSearchKey() {
  return ['organization', '/organization/insights/search', 'POST'] as const
}

export function usePostOrganizationInsightsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.insights.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.insights.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.insights.search.post>[0]
      options?: Parameters<typeof client.organization.insights.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationInsightsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization.insights.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.insights.search.post>[0]
        options?: Parameters<typeof client.organization.insights.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.insights.search.post>[0]
            options?: Parameters<typeof client.organization.insights.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.insights.search.post(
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

export function getPutResourceCollectionsKey() {
  return ['resource-collections', '/resource-collections', 'PUT'] as const
}

export function usePutResourceCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resource-collections']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['resource-collections']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['resource-collections']['put']>[0]
      options?: Parameters<(typeof client)['resource-collections']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResourceCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['resource-collections']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['resource-collections']['put']>[0]
        options?: Parameters<(typeof client)['resource-collections']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['resource-collections']['put']>[0]
            options?: Parameters<(typeof client)['resource-collections']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['resource-collections'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
