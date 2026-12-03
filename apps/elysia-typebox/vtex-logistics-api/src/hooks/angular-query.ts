import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/adddayofweekblocked',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .adddayofweekblocked.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/getdayofweekblocked',
    params,
  ] as const
}

export function getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.carriers>['getdayofweekblocked']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .getdayofweekblocked.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.logistics.pvt.configuration.carriers
      >['getdayofweekblocked']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/removedayofweekblocked',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .removedayofweekblocked.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationDocksQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/docks'] as const
}

export function getApiLogisticsPvtConfigurationDocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationDocksQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationDocksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.docks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationDocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationDocksQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationDocksMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.docks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationDocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogisticsPvtConfigurationDocksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationDocksDockIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', params] as const
}

export function getApiLogisticsPvtConfigurationDocksDockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationDocksDockIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationDocksDockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationDocksDockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationDocksDockIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtConfigurationDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/activation', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .activation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationDocksDockIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/deactivation', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .deactivation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationDocksDockIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.docks
              >['deactivation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/freights/{carrierId}/values/update',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .freights(params)
        .values.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey(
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

export function getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>['values']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .freights(params)(params2)
        .values.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationFreightsCarrierIdCepValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: () => Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.freights>
      >['values']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiLogisticsPvtConfigurationGeoshapeQueryKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/geoshape', keyArgs] as const
}

export function getApiLogisticsPvtConfigurationGeoshapeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapeQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationGeoshapeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.geoshape.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationGeoshape<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationGeoshapeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtConfigurationGeoshapeMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationGeoshapeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationGeoshapeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.geoshape.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtConfigurationGeoshape<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLogisticsPvtConfigurationGeoshapeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', params] as const
}

export function getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .geoshape(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationGeoshapePolygonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .geoshape(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtConfigurationGeoshapePolygonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationHolidaysQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays'] as const
}

export function getApiLogisticsPvtConfigurationHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationHolidaysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.holidays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationHolidaysQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', params] as const
}

export function getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationHolidaysHolidayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationPickuppointsQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints'] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.pickuppoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationPickuppoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationPickuppointsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/_search', keyArgs] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.pickuppoints._search.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationPickuppointsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationPickuppointsSearchQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', params] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationWarehousesQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses'] as const
}

export function getApiLogisticsPvtConfigurationWarehousesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationWarehousesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.warehouses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationWarehouses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationWarehousesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationWarehousesMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.warehouses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationWarehouses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogisticsPvtConfigurationWarehousesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', params] as const
}

export function getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .activation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .deactivation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey(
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

export function getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['dispatched']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .dispatched.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['dispatched']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey(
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

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .docks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryItemsSkuIdDocksDockId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey(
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

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryOptions<
  TData = Extract<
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .docks(params2)
        .warehouses(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId<
  TData = Extract<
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
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
        >['warehouses']
      >['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  })
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey(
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

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey(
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

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
  >[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['supplyLots']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}',
    'PUT',
  ] as const
}

export function getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}/transfer',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots(params3)
        .transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtInventoryReservationsMutationKey() {
  return ['api', '/api/logistics/pvt/inventory/reservations', 'POST'] as const
}

export function getPostApiLogisticsPvtInventoryReservationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory.reservations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtInventoryReservations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogisticsPvtInventoryReservationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtInventoryReservationsReservationIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/reservations/{reservationId}', params] as const
}

export function getApiLogisticsPvtInventoryReservationsReservationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryReservationsReservationIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryReservationsReservationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryReservationsReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsReservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryReservationsReservationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtInventoryReservationsReservationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtInventoryReservationsReservationIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey(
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

export function getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventoryReservationsWarehouseIdSkuId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: () => Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getApiLogisticsPvtInventorySkusSkuIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/skus/{skuId}', params] as const
}

export function getApiLogisticsPvtInventorySkusSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventorySkusSkuIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventorySkusSkuIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .skus(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtInventorySkusSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventorySkusSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtInventorySkusSkuIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    'PUT',
  ] as const
}

export function getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .skus(params)
        .warehouses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtShippingPoliciesQueryKey(
  options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/shipping-policies', keyArgs] as const
}

export function getApiLogisticsPvtShippingPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtShippingPoliciesQueryKey>
  >({
    queryKey: getApiLogisticsPvtShippingPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtShippingPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtShippingPoliciesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostApiLogisticsPvtShippingPoliciesMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies', 'POST'] as const
}

export function getPostApiLogisticsPvtShippingPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
      options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtShippingPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtShippingPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
          options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogisticsPvtShippingPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLogisticsPvtShippingPoliciesIdQueryKey(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
) {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', params] as const
}

export function getApiLogisticsPvtShippingPoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: Parameters<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtShippingPoliciesIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtShippingPoliciesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLogisticsPvtShippingPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiLogisticsPvtShippingPoliciesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutApiLogisticsPvtShippingPoliciesIdMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'PUT'] as const
}

export function getPutApiLogisticsPvtShippingPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>[0]
      options: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtShippingPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLogisticsPvtShippingPoliciesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteApiLogisticsPvtShippingPoliciesIdMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtShippingPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtShippingPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLogisticsPvtShippingPoliciesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiLogisticsPvtShippingCalculateMutationKey() {
  return ['api', '/api/logistics/pvt/shipping/calculate', 'POST'] as const
}

export function getPostApiLogisticsPvtShippingCalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtShippingCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.shipping.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiLogisticsPvtShippingCalculate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLogisticsPvtShippingCalculateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
