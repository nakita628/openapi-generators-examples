import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCarKey() {
  return ['car'] as const
}

export function getClientKey() {
  return ['client'] as const
}

export function getCrmCheckKey() {
  return ['crm_check'] as const
}

export function getDealerKey() {
  return ['dealer'] as const
}

export function getDealersKey() {
  return ['dealers'] as const
}

export function getDecodeKey() {
  return ['decode'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getImageKey() {
  return ['image'] as const
}

export function getListingKey() {
  return ['listing'] as const
}

export function getMdsKey() {
  return ['mds'] as const
}

export function getPopularKey() {
  return ['popular'] as const
}

export function getPredictKey() {
  return ['predict'] as const
}

export function getSalesKey() {
  return ['sales'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSpecsKey() {
  return ['specs'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getCarDealerInventoryActiveQueryKey(
  options?: Parameters<typeof client.car.dealer.inventory.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['car', '/car/dealer/inventory/active', keyArgs] as const
}

export function getCarDealerInventoryActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.car.dealer.inventory.active.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCarDealerInventoryActiveQueryKey>
  >({
    queryKey: getCarDealerInventoryActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.car.dealer.inventory.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCarDealerInventoryActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCarDealerInventoryActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.car.dealer.inventory.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCarDealerInventoryActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCarRecallVinQueryKey(
  params: Parameters<typeof client.car.recall>[0],
  options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['car', '/car/recall/{vin}', params, keyArgs] as const
}

export function getCarRecallVinQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.car.recall>[0],
  options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCarRecallVinQueryKey>
  >({
    queryKey: getCarRecallVinQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.car
        .recall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCarRecallVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.car.recall>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCarRecallVinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCarRecallVinQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getClientConfigureGetQueryKey(
  options: Parameters<typeof client.client.configure.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['client', '/client/configure/get', keyArgs] as const
}

export function getClientConfigureGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.client.configure.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.get.get>>['error'], null>,
>(options: Parameters<typeof client.client.configure.get.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.client.configure.get.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClientConfigureGetQueryKey>
  >({
    queryKey: getClientConfigureGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.client.configure.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClientConfigureGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.client.configure.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.get.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.client.configure.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClientConfigureGetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.client.configure.get.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getClientConfigureGetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostClientConfigureSetMutationKey() {
  return ['client', '/client/configure/set', 'POST'] as const
}

export function getPostClientConfigureSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.client.configure.set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.client.configure.set.post>[0]
      options: Parameters<typeof client.client.configure.set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientConfigureSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client.configure.set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClientConfigureSet<
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.client.configure.set.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.client.configure.set.post>[0]
            options: Parameters<typeof client.client.configure.set.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClientConfigureSetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrmCheckCarVinQueryKey(
  params: Parameters<typeof client.crm_check.car>[0],
  options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm_check', '/crm_check/car/{vin}', params, keyArgs] as const
}

export function getCrmCheckCarVinQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm_check.car>[0],
  options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmCheckCarVinQueryKey>
  >({
    queryKey: getCrmCheckCarVinQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm_check
        .car(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCrmCheckCarVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm_check.car>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrmCheckCarVinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmCheckCarVinQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDealerCarUkIdQueryKey(
  params: Parameters<typeof client.dealer.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/car/uk/{id}', params, keyArgs] as const
}

export function getDealerCarUkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dealer.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealerCarUkIdQueryKey>
  >({
    queryKey: getDealerCarUkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealer.car
        .uk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDealerCarUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.dealer.car.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealerCarUkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealerCarUkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDealerCarIdQueryKey(
  params: Parameters<typeof client.dealer.car>[0],
  options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/car/{id}', params, keyArgs] as const
}

export function getDealerCarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dealer.car>[0],
  options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealerCarIdQueryKey>
  >({
    queryKey: getDealerCarIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealer
        .car(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDealerCarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.dealer.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealerCarIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealerCarIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDealerHeavyEquipmentIdQueryKey(
  params: Parameters<(typeof client.dealer)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/heavy-equipment/{id}', params, keyArgs] as const
}

export function getDealerHeavyEquipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dealer)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealerHeavyEquipmentIdQueryKey>
  >({
    queryKey: getDealerHeavyEquipmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealer['heavy-equipment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealerHeavyEquipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.dealer)['heavy-equipment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealerHeavyEquipmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDealerHeavyEquipmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDealerMotorcycleIdQueryKey(
  params: Parameters<typeof client.dealer.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/motorcycle/{id}', params, keyArgs] as const
}

export function getDealerMotorcycleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dealer.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealerMotorcycleIdQueryKey>
  >({
    queryKey: getDealerMotorcycleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealer
        .motorcycle(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDealerMotorcycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.dealer.motorcycle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealerMotorcycleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDealerMotorcycleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDealerRvIdQueryKey(
  params: Parameters<typeof client.dealer.rv>[0],
  options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/rv/{id}', params, keyArgs] as const
}

export function getDealerRvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dealer.rv>[0],
  options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealerRvIdQueryKey>
  >({
    queryKey: getDealerRvIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealer
        .rv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDealerRvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.dealer.rv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealerRvIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealerRvIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDealersCarQueryKey(options?: Parameters<typeof client.dealers.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/car', keyArgs] as const
}

export function getDealersCarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.get>>['error'], null>,
>(options?: Parameters<typeof client.dealers.car.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDealersCarQueryKey>
  >({
    queryKey: getDealersCarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealers.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealersCar<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDealersCarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.car.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealersCarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDealersCarUkQueryKey(options?: Parameters<typeof client.dealers.car.uk.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/car/uk', keyArgs] as const
}

export function getDealersCarUkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.uk.get>>['error'], null>,
>(options?: Parameters<typeof client.dealers.car.uk.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDealersCarUkQueryKey>
  >({
    queryKey: getDealersCarUkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealers.car.uk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealersCarUk<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.uk.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDealersCarUkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.car.uk.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealersCarUkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDealersHeavyEquipmentQueryKey(
  options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/heavy-equipment', keyArgs] as const
}

export function getDealersHeavyEquipmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDealersHeavyEquipmentQueryKey>
  >({
    queryKey: getDealersHeavyEquipmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealers['heavy-equipment'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealersHeavyEquipment<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealersHeavyEquipmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealersHeavyEquipmentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDealersMotorcycleQueryKey(
  options?: Parameters<typeof client.dealers.motorcycle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/motorcycle', keyArgs] as const
}

export function getDealersMotorcycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.motorcycle.get>>['error'], null>,
>(options?: Parameters<typeof client.dealers.motorcycle.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dealers.motorcycle.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDealersMotorcycleQueryKey>
  >({
    queryKey: getDealersMotorcycleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealers.motorcycle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealersMotorcycle<
  TData = Extract<
    Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.motorcycle.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDealersMotorcycleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.motorcycle.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealersMotorcycleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDealersRvQueryKey(options?: Parameters<typeof client.dealers.rv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/rv', keyArgs] as const
}

export function getDealersRvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.rv.get>>['error'], null>,
>(options?: Parameters<typeof client.dealers.rv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDealersRvQueryKey>
  >({
    queryKey: getDealersRvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dealers.rv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDealersRv<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.rv.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDealersRvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.rv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDealersRvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDecodeCarEpiVinSpecsQueryKey(
  params: Parameters<typeof client.decode.car.epi>[0],
  options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/epi/{vin}/specs', params, keyArgs] as const
}

export function getDecodeCarEpiVinSpecsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.decode.car.epi>[0],
  options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDecodeCarEpiVinSpecsQueryKey>
  >({
    queryKey: getDecodeCarEpiVinSpecsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.decode.car
        .epi(params)
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDecodeCarEpiVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.decode.car.epi>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDecodeCarEpiVinSpecsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDecodeCarEpiVinSpecsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDecodeCarNeovinVinSpecsQueryKey(
  params: Parameters<typeof client.decode.car.neovin>[0],
  options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/neovin/{vin}/specs', params, keyArgs] as const
}

export function getDecodeCarNeovinVinSpecsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.decode.car.neovin>[0],
  options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDecodeCarNeovinVinSpecsQueryKey>
  >({
    queryKey: getDecodeCarNeovinVinSpecsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.decode.car
        .neovin(params)
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDecodeCarNeovinVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.decode.car.neovin>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDecodeCarNeovinVinSpecsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDecodeCarNeovinVinSpecsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDecodeCarVinSpecsQueryKey(
  params: Parameters<typeof client.decode.car>[0],
  options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/{vin}/specs', params, keyArgs] as const
}

export function getDecodeCarVinSpecsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.decode.car>[0],
  options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDecodeCarVinSpecsQueryKey>
  >({
    queryKey: getDecodeCarVinSpecsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.decode
        .car(params)
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDecodeCarVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.decode.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDecodeCarVinSpecsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDecodeCarVinSpecsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHistoryCarUkVrmQueryKey(
  params: Parameters<typeof client.history.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/car/uk/{vrm}', params, keyArgs] as const
}

export function getHistoryCarUkVrmQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryCarUkVrmQueryKey>
  >({
    queryKey: getHistoryCarUkVrmQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.car
        .uk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryCarUkVrm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history.car.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryCarUkVrmQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryCarUkVrmQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHistoryCarVinQueryKey(
  params: Parameters<typeof client.history.car>[0],
  options?: Parameters<ReturnType<typeof client.history.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/car/{vin}', params, keyArgs] as const
}

export function getHistoryCarVinQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history.car>[0],
  options?: Parameters<ReturnType<typeof client.history.car>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryCarVinQueryKey>
  >({
    queryKey: getHistoryCarVinQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history
        .car(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryCarVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryCarVinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.car>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryCarVinQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getImageCacheCarListingIDImageIDQueryKey(
  params: Parameters<typeof client.image.cache.car>[0],
  params2: Parameters<ReturnType<typeof client.image.cache.car>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['image', '/image/cache/car/{listingID}/{imageID}', params, params2, keyArgs] as const
}

export function getImageCacheCarListingIDImageIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.image.cache.car>[0],
  params2: Parameters<ReturnType<typeof client.image.cache.car>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getImageCacheCarListingIDImageIDQueryKey>
  >({
    queryKey: getImageCacheCarListingIDImageIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.image.cache
        .car(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createImageCacheCarListingIDImageID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.image.cache.car>[0],
  params2: () => Parameters<ReturnType<typeof client.image.cache.car>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getImageCacheCarListingIDImageIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getImageCacheCarListingIDImageIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getListingCarAuctionIdQueryKey(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}', params, keyArgs] as const
}

export function getListingCarAuctionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarAuctionIdQueryKey>
  >({
    queryKey: getListingCarAuctionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .auction(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarAuctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.auction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarAuctionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarAuctionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarAuctionIdExtraQueryKey(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}/extra', params, keyArgs] as const
}

export function getListingCarAuctionIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarAuctionIdExtraQueryKey>
  >({
    queryKey: getListingCarAuctionIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .auction(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarAuctionIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.auction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarAuctionIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarAuctionIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarAuctionIdMediaQueryKey(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}/media', params, keyArgs] as const
}

export function getListingCarAuctionIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.auction>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarAuctionIdMediaQueryKey>
  >({
    queryKey: getListingCarAuctionIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .auction(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarAuctionIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.auction>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarAuctionIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarAuctionIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarFsboIdQueryKey(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}', params, keyArgs] as const
}

export function getListingCarFsboIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarFsboIdQueryKey>
  >({
    queryKey: getListingCarFsboIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .fsbo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarFsboId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.fsbo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarFsboIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingCarFsboIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingCarFsboIdExtraQueryKey(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}/extra', params, keyArgs] as const
}

export function getListingCarFsboIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarFsboIdExtraQueryKey>
  >({
    queryKey: getListingCarFsboIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .fsbo(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarFsboIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.fsbo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarFsboIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarFsboIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarFsboIdMediaQueryKey(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}/media', params, keyArgs] as const
}

export function getListingCarFsboIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.fsbo>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarFsboIdMediaQueryKey>
  >({
    queryKey: getListingCarFsboIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .fsbo(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarFsboIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.fsbo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarFsboIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarFsboIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarUkIdQueryKey(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}', params, keyArgs] as const
}

export function getListingCarUkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarUkIdQueryKey>
  >({
    queryKey: getListingCarUkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .uk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarUkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingCarUkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingCarUkIdExtraQueryKey(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}/extra', params, keyArgs] as const
}

export function getListingCarUkIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarUkIdExtraQueryKey>
  >({
    queryKey: getListingCarUkIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .uk(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarUkIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarUkIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarUkIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarUkIdMediaQueryKey(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}/media', params, keyArgs] as const
}

export function getListingCarUkIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarUkIdMediaQueryKey>
  >({
    queryKey: getListingCarUkIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.car
        .uk(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarUkIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarUkIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingCarUkIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingCarIdQueryKey(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}', params, keyArgs] as const
}

export function getListingCarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarIdQueryKey>
  >({
    queryKey: getListingCarIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .car(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingCarIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingCarIdExtraQueryKey(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}/extra', params, keyArgs] as const
}

export function getListingCarIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarIdExtraQueryKey>
  >({
    queryKey: getListingCarIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .car(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingCarIdExtraQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingCarIdMediaQueryKey(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}/media', params, keyArgs] as const
}

export function getListingCarIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.car>[0],
  options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingCarIdMediaQueryKey>
  >({
    queryKey: getListingCarIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .car(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingCarIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.car>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingCarIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingCarIdMediaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingHeavyEquipmentIdQueryKey(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}', params, keyArgs] as const
}

export function getListingHeavyEquipmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingHeavyEquipmentIdQueryKey>
  >({
    queryKey: getListingHeavyEquipmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing['heavy-equipment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListingHeavyEquipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingHeavyEquipmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingHeavyEquipmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingHeavyEquipmentIdExtraQueryKey(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}/extra', params, keyArgs] as const
}

export function getListingHeavyEquipmentIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingHeavyEquipmentIdExtraQueryKey>
  >({
    queryKey: getListingHeavyEquipmentIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing['heavy-equipment'](params).extra.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListingHeavyEquipmentIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingHeavyEquipmentIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingHeavyEquipmentIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingHeavyEquipmentIdMediaQueryKey(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}/media', params, keyArgs] as const
}

export function getListingHeavyEquipmentIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingHeavyEquipmentIdMediaQueryKey>
  >({
    queryKey: getListingHeavyEquipmentIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing['heavy-equipment'](params).media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListingHeavyEquipmentIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.listing)['heavy-equipment']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingHeavyEquipmentIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingHeavyEquipmentIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingMotorcycleIdQueryKey(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}', params, keyArgs] as const
}

export function getListingMotorcycleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingMotorcycleIdQueryKey>
  >({
    queryKey: getListingMotorcycleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .motorcycle(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingMotorcycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.motorcycle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingMotorcycleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingMotorcycleIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingMotorcycleIdExtraQueryKey(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}/extra', params, keyArgs] as const
}

export function getListingMotorcycleIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingMotorcycleIdExtraQueryKey>
  >({
    queryKey: getListingMotorcycleIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .motorcycle(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingMotorcycleIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.motorcycle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingMotorcycleIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingMotorcycleIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingMotorcycleIdMediaQueryKey(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}/media', params, keyArgs] as const
}

export function getListingMotorcycleIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.motorcycle>[0],
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingMotorcycleIdMediaQueryKey>
  >({
    queryKey: getListingMotorcycleIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .motorcycle(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingMotorcycleIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.motorcycle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingMotorcycleIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingMotorcycleIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingRvUkIdQueryKey(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}', params, keyArgs] as const
}

export function getListingRvUkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvUkIdQueryKey>
  >({
    queryKey: getListingRvUkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.rv
        .uk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.rv.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvUkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingRvUkIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingRvUkIdExtraQueryKey(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}/extra', params, keyArgs] as const
}

export function getListingRvUkIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvUkIdExtraQueryKey>
  >({
    queryKey: getListingRvUkIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.rv
        .uk(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvUkIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.rv.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvUkIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingRvUkIdExtraQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingRvUkIdMediaQueryKey(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}/media', params, keyArgs] as const
}

export function getListingRvUkIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.rv.uk>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvUkIdMediaQueryKey>
  >({
    queryKey: getListingRvUkIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing.rv
        .uk(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvUkIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.rv.uk>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvUkIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListingRvUkIdMediaQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getListingRvIdQueryKey(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}', params, keyArgs] as const
}

export function getListingRvIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvIdQueryKey>
  >({
    queryKey: getListingRvIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .rv(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.listing.rv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingRvIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingRvIdExtraQueryKey(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}/extra', params, keyArgs] as const
}

export function getListingRvIdExtraQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvIdExtraQueryKey>
  >({
    queryKey: getListingRvIdExtraQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .rv(params)
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.rv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvIdExtraQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingRvIdExtraQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getListingRvIdMediaQueryKey(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}/media', params, keyArgs] as const
}

export function getListingRvIdMediaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.listing.rv>[0],
  options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListingRvIdMediaQueryKey>
  >({
    queryKey: getListingRvIdMediaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.listing
        .rv(params)
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createListingRvIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.listing.rv>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListingRvIdMediaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListingRvIdMediaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getMdsCarQueryKey(options?: Parameters<typeof client.mds.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mds', '/mds/car', keyArgs] as const
}

export function getMdsCarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mds.car.get>>['error'], null>,
>(options?: Parameters<typeof client.mds.car.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMdsCarQueryKey>
  >({
    queryKey: getMdsCarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mds.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMdsCar<
  TData = Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mds.car.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMdsCarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mds.car.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMdsCarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPopularCarsQueryKey(options: Parameters<typeof client.popular.cars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['popular', '/popular/cars', keyArgs] as const
}

export function getPopularCarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.popular.cars.get>>['error'], null>,
>(options: Parameters<typeof client.popular.cars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPopularCarsQueryKey>
  >({
    queryKey: getPopularCarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.popular.cars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPopularCars<
  TData = Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.popular.cars.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPopularCarsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.popular.cars.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPopularCarsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPredictCarPriceQueryKey(
  options: Parameters<typeof client.predict.car.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/price', keyArgs] as const
}

export function getPredictCarPriceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.price.get>>['error'], null>,
>(options: Parameters<typeof client.predict.car.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predict.car.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictCarPriceQueryKey>
  >({
    queryKey: getPredictCarPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predict.car.price.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPredictCarPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.price.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.price.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPredictCarPriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.car.price.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPredictCarPriceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPredictCarUkFmvQueryKey(
  options?: Parameters<typeof client.predict.car.uk.fmv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/uk/fmv', keyArgs] as const
}

export function getPredictCarUkFmvQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>['error'], null>,
>(options?: Parameters<typeof client.predict.car.uk.fmv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictCarUkFmvQueryKey>
  >({
    queryKey: getPredictCarUkFmvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predict.car.uk.fmv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPredictCarUkFmv<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPredictCarUkFmvQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predict.car.uk.fmv.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPredictCarUkFmvQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPredictCarUkPriceQueryKey(
  options?: Parameters<typeof client.predict.car.uk.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/uk/price', keyArgs] as const
}

export function getPredictCarUkPriceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.price.get>>['error'], null>,
>(options?: Parameters<typeof client.predict.car.uk.price.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predict.car.uk.price.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictCarUkPriceQueryKey>
  >({
    queryKey: getPredictCarUkPriceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predict.car.uk.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPredictCarUkPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.price.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPredictCarUkPriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predict.car.uk.price.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPredictCarUkPriceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSalesCarQueryKey(options?: Parameters<typeof client.sales.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales/car', keyArgs] as const
}

export function getSalesCarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.car.get>>['error'], null>,
>(options?: Parameters<typeof client.sales.car.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSalesCarQueryKey>
  >({
    queryKey: getSalesCarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sales.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSalesCar<
  TData = Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.car.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSalesCarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.car.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSalesCarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarActiveQueryKey(
  options?: Parameters<typeof client.search.car.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/active', keyArgs] as const
}

export function getSearchCarActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.car.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarActiveQueryKey>
  >({
    queryKey: getSearchCarActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSearchCarActiveRankMutationKey() {
  return ['search', '/search/car/active/rank', 'POST'] as const
}

export function getPostSearchCarActiveRankMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.rank.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.car.active.rank.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.search.car.active.rank.post>[0]
      options?: Parameters<typeof client.search.car.active.rank.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchCarActiveRankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.car.active.rank.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchCarActiveRank<
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.rank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.active.rank.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.car.active.rank.post>[0]
            options?: Parameters<typeof client.search.car.active.rank.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchCarActiveRankMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSearchCarActiveRankListingsMutationKey() {
  return ['search', '/search/car/active/rank/listings', 'POST'] as const
}

export function getPostSearchCarActiveRankListingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.car.active.rank.listings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.car.active.rank.listings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.search.car.active.rank.listings.post>[0]
      options?: Parameters<typeof client.search.car.active.rank.listings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchCarActiveRankListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.car.active.rank.listings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSearchCarActiveRankListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.car.active.rank.listings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.active.rank.listings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.search.car.active.rank.listings.post>[0]
            options?: Parameters<typeof client.search.car.active.rank.listings.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSearchCarActiveRankListingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchCarAuctionActiveQueryKey(
  options?: Parameters<typeof client.search.car.auction.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/auction/active', keyArgs] as const
}

export function getSearchCarAuctionActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.auction.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.auction.active.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarAuctionActiveQueryKey>
  >({
    queryKey: getSearchCarAuctionActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.auction.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarAuctionActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.auction.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarAuctionActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.auction.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarAuctionActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/auto-complete', keyArgs] as const
}

export function getSearchCarAutoCompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarAutoCompleteQueryKey>
  >({
    queryKey: getSearchCarAutoCompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarAutoCompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchCarAutoCompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarFsboActiveQueryKey(
  options?: Parameters<typeof client.search.car.fsbo.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/fsbo/active', keyArgs] as const
}

export function getSearchCarFsboActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.fsbo.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarFsboActiveQueryKey>
  >({
    queryKey: getSearchCarFsboActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.fsbo.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarFsboActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarFsboActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.fsbo.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarFsboActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarIncentiveOemQueryKey(
  options?: Parameters<typeof client.search.car.incentive.oem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/incentive/oem', keyArgs] as const
}

export function getSearchCarIncentiveOemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.incentive.oem.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarIncentiveOemQueryKey>
  >({
    queryKey: getSearchCarIncentiveOemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.incentive.oem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarIncentiveOem<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarIncentiveOemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.incentive.oem.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarIncentiveOemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarRecentsQueryKey(
  options?: Parameters<typeof client.search.car.recents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/recents', keyArgs] as const
}

export function getSearchCarRecentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.recents.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.recents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.car.recents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarRecentsQueryKey>
  >({
    queryKey: getSearchCarRecentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.recents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarRecents<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.recents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.recents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarRecentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.recents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarRecentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarUkActiveQueryKey(
  options?: Parameters<typeof client.search.car.uk.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/uk/active', keyArgs] as const
}

export function getSearchCarUkActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.uk.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.car.uk.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarUkActiveQueryKey>
  >({
    queryKey: getSearchCarUkActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.uk.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarUkActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarUkActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.uk.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarUkActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchCarUkRecentsQueryKey(
  options?: Parameters<typeof client.search.car.uk.recents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/uk/recents', keyArgs] as const
}

export function getSearchCarUkRecentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.recents.get>>['error'], null>,
>(options?: Parameters<typeof client.search.car.uk.recents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.car.uk.recents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCarUkRecentsQueryKey>
  >({
    queryKey: getSearchCarUkRecentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.car.uk.recents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchCarUkRecents<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.recents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchCarUkRecentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.uk.recents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchCarUkRecentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchHeavyEquipmentActiveQueryKey(
  options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/heavy-equipment/active', keyArgs] as const
}

export function getSearchHeavyEquipmentActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchHeavyEquipmentActiveQueryKey>
  >({
    queryKey: getSearchHeavyEquipmentActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search['heavy-equipment'].active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchHeavyEquipmentActive<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchHeavyEquipmentActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchHeavyEquipmentActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchHeavyEquipmentAutoCompleteQueryKey(
  options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/heavy-equipment/auto-complete', keyArgs] as const
}

export function getSearchHeavyEquipmentAutoCompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchHeavyEquipmentAutoCompleteQueryKey>
  >({
    queryKey: getSearchHeavyEquipmentAutoCompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search['heavy-equipment']['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchHeavyEquipmentAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchHeavyEquipmentAutoCompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSearchHeavyEquipmentAutoCompleteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchMotorcycleActiveQueryKey(
  options?: Parameters<typeof client.search.motorcycle.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/motorcycle/active', keyArgs] as const
}

export function getSearchMotorcycleActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.motorcycle.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.motorcycle.active.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMotorcycleActiveQueryKey>
  >({
    queryKey: getSearchMotorcycleActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.motorcycle.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchMotorcycleActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.motorcycle.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchMotorcycleActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.motorcycle.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchMotorcycleActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchMotorcycleAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/motorcycle/auto-complete', keyArgs] as const
}

export function getSearchMotorcycleAutoCompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMotorcycleAutoCompleteQueryKey>
  >({
    queryKey: getSearchMotorcycleAutoCompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.motorcycle['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchMotorcycleAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchMotorcycleAutoCompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSearchMotorcycleAutoCompleteQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSearchRvActiveQueryKey(
  options?: Parameters<typeof client.search.rv.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/active', keyArgs] as const
}

export function getSearchRvActiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.rv.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchRvActiveQueryKey>
  >({
    queryKey: getSearchRvActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.rv.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchRvActive<
  TData = Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchRvActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.rv.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchRvActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchRvAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/auto-complete', keyArgs] as const
}

export function getSearchRvAutoCompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchRvAutoCompleteQueryKey>
  >({
    queryKey: getSearchRvAutoCompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.rv['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchRvAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchRvAutoCompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchRvAutoCompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchRvUkActiveQueryKey(
  options?: Parameters<typeof client.search.rv.uk.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/uk/active', keyArgs] as const
}

export function getSearchRvUkActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.uk.active.get>>['error'], null>,
>(options?: Parameters<typeof client.search.rv.uk.active.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.rv.uk.active.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchRvUkActiveQueryKey>
  >({
    queryKey: getSearchRvUkActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.rv.uk.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchRvUkActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.uk.active.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchRvUkActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.rv.uk.active.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchRvUkActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSpecsCarAutoCompleteQueryKey(
  options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['specs', '/specs/car/auto-complete', keyArgs] as const
}

export function getSpecsCarAutoCompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpecsCarAutoCompleteQueryKey>
  >({
    queryKey: getSpecsCarAutoCompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.specs.car['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSpecsCarAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpecsCarAutoCompleteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpecsCarAutoCompleteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSpecsCarTermsQueryKey(
  options: Parameters<typeof client.specs.car.terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['specs', '/specs/car/terms', keyArgs] as const
}

export function getSpecsCarTermsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.specs.car.terms.get>>['error'], null>,
>(options: Parameters<typeof client.specs.car.terms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpecsCarTermsQueryKey>
  >({
    queryKey: getSpecsCarTermsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.specs.car.terms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSpecsCarTerms<
  TData = Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.specs.car.terms.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSpecsCarTermsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.specs.car.terms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSpecsCarTermsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStatsCarQueryKey(options?: Parameters<typeof client.stats.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/car', keyArgs] as const
}

export function getStatsCarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.car.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.car.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCarQueryKey>
  >({
    queryKey: getStatsCarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatsCar<
  TData = Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.car.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatsCarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.car.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatsCarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
