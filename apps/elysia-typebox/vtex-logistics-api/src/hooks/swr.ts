import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/adddayofweekblocked',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['adddayofweekblocked']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['adddayofweekblocked']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['adddayofweekblocked']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['adddayofweekblocked']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['adddayofweekblocked']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['adddayofweekblocked']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['adddayofweekblocked']['post']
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
                typeof client.api.logistics.pvt.configuration.carriers
              >['adddayofweekblocked']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['adddayofweekblocked']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .carriers(params)
          .adddayofweekblocked.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/getdayofweekblocked',
    params,
  ] as const
}

export function useGetApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['getdayofweekblocked']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.logistics.pvt.configuration.carriers
      >['getdayofweekblocked']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['getdayofweekblocked']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .carriers(params)
          .getdayofweekblocked.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['getdayofweekblocked']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.logistics.pvt.configuration.carriers
      >['getdayofweekblocked']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['getdayofweekblocked']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .carriers(params)
          .getdayofweekblocked.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/removedayofweekblocked',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['removedayofweekblocked']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['removedayofweekblocked']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['removedayofweekblocked']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['removedayofweekblocked']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['removedayofweekblocked']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['removedayofweekblocked']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['removedayofweekblocked']['post']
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
                typeof client.api.logistics.pvt.configuration.carriers
              >['removedayofweekblocked']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['removedayofweekblocked']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .carriers(params)
          .removedayofweekblocked.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationDocksKey() {
  return ['api', '/api/logistics/pvt/configuration/docks'] as const
}

export function useGetApiLogisticsPvtConfigurationDocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationDocksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.docks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationDocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationDocksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.docks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationDocksKey() {
  return ['api', '/api/logistics/pvt/configuration/docks', 'POST'] as const
}

export function usePostApiLogisticsPvtConfigurationDocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtConfigurationDocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
        options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
            options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration.docks.post(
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

export function getGetApiLogisticsPvtConfigurationDocksDockIdKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', params] as const
}

export function useGetApiLogisticsPvtConfigurationDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationDocksDockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .docks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationDocksDockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .docks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLogisticsPvtConfigurationDocksDockIdKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtConfigurationDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtConfigurationDocksDockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .docks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdActivationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/activation', 'POST'] as const
}

export function usePostApiLogisticsPvtConfigurationDocksDockIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtConfigurationDocksDockIdActivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .docks(params)
          .activation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/deactivation', 'POST'] as const
}

export function usePostApiLogisticsPvtConfigurationDocksDockIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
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
                typeof client.api.logistics.pvt.configuration.docks
              >['deactivation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.docks
              >['deactivation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .docks(params)
          .deactivation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/freights/{carrierId}/values/update',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.freights
        >['values']['update']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.freights
            >['values']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.freights
          >['values']['update']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.freights
          >['values']['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.freights
            >['values']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.freights
          >['values']['update']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.freights
          >['values']['update']['post']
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
                typeof client.api.logistics.pvt.configuration.freights
              >['values']['update']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.freights
              >['values']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .freights(params)
          .values.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/configuration/freights/{carrierId}/{cep}/values',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtConfigurationFreightsCarrierIdCepValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.freights>
            >['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.freights>
      >['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.freights>
            >['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .freights(params)(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationFreightsCarrierIdCepValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.freights>
            >['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.freights>
      >['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.freights>
            >['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .freights(params)(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationGeoshapeKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/geoshape', keyArgs] as const
}

export function useGetApiLogisticsPvtConfigurationGeoshape<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationGeoshapeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.geoshape.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationGeoshape<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationGeoshapeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.geoshape.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtConfigurationGeoshapeKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape', 'PUT'] as const
}

export function usePutApiLogisticsPvtConfigurationGeoshape<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLogisticsPvtConfigurationGeoshapeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
        options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
            options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration.geoshape.put(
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

export function getGetApiLogisticsPvtConfigurationGeoshapePolygonNameKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', params] as const
}

export function useGetApiLogisticsPvtConfigurationGeoshapePolygonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationGeoshapePolygonNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .geoshape(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationGeoshapePolygonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationGeoshapePolygonNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .geoshape(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtConfigurationGeoshapePolygonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .geoshape(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationHolidaysKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays'] as const
}

export function useGetApiLogisticsPvtConfigurationHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationHolidaysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationHolidaysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.holidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationHolidaysHolidayIdKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', params] as const
}

export function useGetApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationHolidaysHolidayIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationHolidaysHolidayIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .holidays(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtConfigurationHolidaysHolidayIdKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'PUT'] as const
}

export function usePutApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLogisticsPvtConfigurationHolidaysHolidayIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .holidays(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .holidays(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationPickuppointsKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints'] as const
}

export function useGetApiLogisticsPvtConfigurationPickuppoints<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.pickuppoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationPickuppoints<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.pickuppoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationPickuppointsSearchKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/_search', keyArgs] as const
}

export function useGetApiLogisticsPvtConfigurationPickuppointsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.pickuppoints._search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationPickuppointsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.pickuppoints._search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', params] as const
}

export function useGetApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .pickuppoints(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .pickuppoints(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'PUT'] as const
}

export function usePutApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .pickuppoints(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .pickuppoints(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtConfigurationWarehousesKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses'] as const
}

export function useGetApiLogisticsPvtConfigurationWarehouses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationWarehousesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationWarehouses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationWarehousesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt.configuration.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationWarehousesKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses', 'POST'] as const
}

export function usePostApiLogisticsPvtConfigurationWarehouses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtConfigurationWarehousesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
        options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
            options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration.warehouses.post(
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

export function getGetApiLogisticsPvtConfigurationWarehousesWarehouseIdKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', params] as const
}

export function useGetApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationWarehousesWarehouseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .warehouses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtConfigurationWarehousesWarehouseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .warehouses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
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
              ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .warehouses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['activation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['activation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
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
                typeof client.api.logistics.pvt.configuration.warehouses
              >['activation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.warehouses
              >['activation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .warehouses(params)
          .activation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['deactivation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.warehouses
          >['deactivation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.warehouses
          >['deactivation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['deactivation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.warehouses
          >['deactivation']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.warehouses
          >['deactivation']['post']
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
                typeof client.api.logistics.pvt.configuration.warehouses
              >['deactivation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.warehouses
              >['deactivation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.configuration
          .warehouses(params)
          .deactivation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{itemId}/warehouses/{warehouseId}/dispatched',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['dispatched']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['dispatched']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedKey(
            params,
            params2,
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
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['dispatched']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .dispatched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['dispatched']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['dispatched']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedKey(
            params,
            params2,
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
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['dispatched']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .dispatched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtInventoryItemsSkuIdDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .docks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryItemsSkuIdDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .docks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}/warehouses/{warehouseId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
        >['warehouses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .docks(params2)
          .warehouses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
        >['warehouses']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .docks(params2)
          .warehouses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['supplyLots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsKey(
            params,
            params2,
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
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .supplyLots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['supplyLots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsKey(
            params,
            params2,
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
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .supplyLots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}',
    'PUT',
  ] as const
}

export function usePutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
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
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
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
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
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
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .supplyLots(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}/transfer',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['transfer']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['transfer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['transfer']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['transfer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['transfer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['transfer']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['transfer']['post']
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
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['transfer']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .items(params)
          .warehouses(params2)
          .supplyLots(params3)
          .transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtInventoryReservationsKey() {
  return ['api', '/api/logistics/pvt/inventory/reservations', 'POST'] as const
}

export function usePostApiLogisticsPvtInventoryReservations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtInventoryReservationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
        options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
            options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory.reservations.post(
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

export function getGetApiLogisticsPvtInventoryReservationsReservationIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/reservations/{reservationId}', params] as const
}

export function useGetApiLogisticsPvtInventoryReservationsReservationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryReservationsReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryReservationsReservationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryReservationsReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.inventory.reservations
            >['acknowledge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.logistics.pvt.inventory.reservations
            >['acknowledge']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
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
                typeof client.api.logistics.pvt.inventory.reservations
              >['acknowledge']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.logistics.pvt.inventory.reservations
              >['acknowledge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)
          .acknowledge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdCancelKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtInventoryReservationsReservationIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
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
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    'POST',
  ] as const
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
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
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)
          .confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{warehouseId}/{skuId}',
    params,
    params2,
  ] as const
}

export function useGetApiLogisticsPvtInventoryReservationsWarehouseIdSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventoryReservationsWarehouseIdSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .reservations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogisticsPvtInventorySkusSkuIdKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/skus/{skuId}', params] as const
}

export function useGetApiLogisticsPvtInventorySkusSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventorySkusSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .skus(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtInventorySkusSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtInventorySkusSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .skus(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    'PUT',
  ] as const
}

export function usePutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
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
            ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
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
            ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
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
                ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.inventory
          .skus(params)
          .warehouses(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogisticsPvtShippingPoliciesKey(
  options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/shipping-policies', keyArgs] as const
}

export function useGetApiLogisticsPvtShippingPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtShippingPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt['shipping-policies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtShippingPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtShippingPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt['shipping-policies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLogisticsPvtShippingPoliciesKey() {
  return ['api', '/api/logistics/pvt/shipping-policies', 'POST'] as const
}

export function usePostApiLogisticsPvtShippingPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
      options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtShippingPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
        options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
            options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt['shipping-policies'].post(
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

export function getGetApiLogisticsPvtShippingPoliciesIdKey(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
) {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', params] as const
}

export function useGetApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtShippingPoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt['shipping-policies'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogisticsPvtShippingPoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.logistics.pvt['shipping-policies'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiLogisticsPvtShippingPoliciesIdKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'PUT'] as const
}

export function usePutApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLogisticsPvtShippingPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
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
              ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).put(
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

export function getDeleteApiLogisticsPvtShippingPoliciesIdKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'DELETE'] as const
}

export function useDeleteApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLogisticsPvtShippingPoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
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
              ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).delete(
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

export function getPostApiLogisticsPvtShippingCalculateKey() {
  return ['api', '/api/logistics/pvt/shipping/calculate', 'POST'] as const
}

export function usePostApiLogisticsPvtShippingCalculate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLogisticsPvtShippingCalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
        options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
            options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.logistics.pvt.shipping.calculate.post(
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
