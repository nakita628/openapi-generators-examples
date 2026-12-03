import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCarDealerInventoryActiveQueryOptions(
  options?: Parameters<typeof client.car.dealer.inventory.active.get>[0],
) {
  return {
    queryKey: getCarDealerInventoryActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.car.dealer.inventory.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCarDealerInventoryActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.car.dealer.inventory.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCarDealerInventoryActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.car.dealer.inventory.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCarDealerInventoryActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.car.dealer.inventory.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCarRecallVinQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.car.recall>[0]>,
  options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['car', '/car/recall/{vin}', toValue(params), keyArgs] as const
}

export function getCarRecallVinQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.car.recall>[0]>,
  options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0],
) {
  return {
    queryKey: computed(() => getCarRecallVinQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.car
        .recall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCarRecallVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.car.recall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.car.recall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCarRecallVinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.car.recall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCarRecallVinQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.car
          .recall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClientConfigureGetQueryKey(
  options: Parameters<typeof client.client.configure.get.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['client', '/client/configure/get', keyArgs] as const
}

export function getClientConfigureGetQueryOptions(
  options: Parameters<typeof client.client.configure.get.get>[0],
) {
  return {
    queryKey: getClientConfigureGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.client.configure.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClientConfigureGet<
  TData = Extract<
    Awaited<ReturnType<typeof client.client.configure.get.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.get.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.client.configure.get.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.client.configure.get.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientConfigureGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.client.configure.get.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClientConfigureGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.client.configure.get.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostClientConfigureSet<
  TError = Exclude<Awaited<ReturnType<typeof client.client.configure.set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientConfigureSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmCheckCarVinQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm_check.car>[0]>,
  options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm_check', '/crm_check/car/{vin}', toValue(params), keyArgs] as const
}

export function getCrmCheckCarVinQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm_check.car>[0]>,
  options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmCheckCarVinQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm_check
        .car(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmCheckCarVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm_check.car>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm_check.car>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmCheckCarVinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm_check.car>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmCheckCarVinQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm_check
          .car(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealerCarUkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/car/uk/{id}', toValue(params), keyArgs] as const
}

export function getDealerCarUkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0],
) {
  return {
    queryKey: computed(() => getDealerCarUkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealer.car
        .uk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDealerCarUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car.uk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealerCarUkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.car.uk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDealerCarUkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealer.car
          .uk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealerCarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/car/{id}', toValue(params), keyArgs] as const
}

export function getDealerCarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0],
) {
  return {
    queryKey: computed(() => getDealerCarIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealer
        .car(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDealerCarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.car>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealerCarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.car>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDealerCarIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealer
          .car(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealerHeavyEquipmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.dealer)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/heavy-equipment/{id}', toValue(params), keyArgs] as const
}

export function getDealerHeavyEquipmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.dealer)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDealerHeavyEquipmentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealer['heavy-equipment'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealerHeavyEquipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.dealer)['heavy-equipment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealerHeavyEquipmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.dealer)['heavy-equipment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDealerHeavyEquipmentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealer['heavy-equipment'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealerMotorcycleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/motorcycle/{id}', toValue(params), keyArgs] as const
}

export function getDealerMotorcycleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0],
) {
  return {
    queryKey: computed(() => getDealerMotorcycleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealer
        .motorcycle(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDealerMotorcycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.motorcycle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.motorcycle>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealerMotorcycleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.motorcycle>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDealerMotorcycleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealer
          .motorcycle(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealerRvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealer', '/dealer/rv/{id}', toValue(params), keyArgs] as const
}

export function getDealerRvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0],
) {
  return {
    queryKey: computed(() => getDealerRvIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealer
        .rv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDealerRvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dealer.rv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dealer.rv>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealerRvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dealer.rv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDealerRvIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealer
          .rv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealersCarQueryKey(options?: Parameters<typeof client.dealers.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/car', keyArgs] as const
}

export function getDealersCarQueryOptions(options?: Parameters<typeof client.dealers.car.get>[0]) {
  return {
    queryKey: getDealersCarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealers.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealersCar<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dealers.car.get>>, { error: null }>['data'],
          ReturnType<typeof getDealersCarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.car.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealersCarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealers.car.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealersCarUkQueryKey(options?: Parameters<typeof client.dealers.car.uk.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/car/uk', keyArgs] as const
}

export function getDealersCarUkQueryOptions(
  options?: Parameters<typeof client.dealers.car.uk.get>[0],
) {
  return {
    queryKey: getDealersCarUkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealers.car.uk.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealersCarUk<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.car.uk.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dealers.car.uk.get>>, { error: null }>['data'],
          ReturnType<typeof getDealersCarUkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.car.uk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealersCarUkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealers.car.uk.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealersHeavyEquipmentQueryKey(
  options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/heavy-equipment', keyArgs] as const
}

export function getDealersHeavyEquipmentQueryOptions(
  options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0],
) {
  return {
    queryKey: getDealersHeavyEquipmentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealers['heavy-equipment'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealersHeavyEquipment<
  TData = Extract<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.dealers)['heavy-equipment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealersHeavyEquipmentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.dealers)['heavy-equipment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealersHeavyEquipmentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealers['heavy-equipment'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealersMotorcycleQueryKey(
  options?: Parameters<typeof client.dealers.motorcycle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/motorcycle', keyArgs] as const
}

export function getDealersMotorcycleQueryOptions(
  options?: Parameters<typeof client.dealers.motorcycle.get>[0],
) {
  return {
    queryKey: getDealersMotorcycleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealers.motorcycle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealersMotorcycle<
  TData = Extract<
    Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.motorcycle.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.dealers.motorcycle.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDealersMotorcycleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.motorcycle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealersMotorcycleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealers.motorcycle.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDealersRvQueryKey(options?: Parameters<typeof client.dealers.rv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dealers', '/dealers/rv', keyArgs] as const
}

export function getDealersRvQueryOptions(options?: Parameters<typeof client.dealers.rv.get>[0]) {
  return {
    queryKey: getDealersRvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dealers.rv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDealersRv<
  TData = Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dealers.rv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dealers.rv.get>>, { error: null }>['data'],
          ReturnType<typeof getDealersRvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dealers.rv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDealersRvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dealers.rv.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDecodeCarEpiVinSpecsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.epi>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/epi/{vin}/specs', toValue(params), keyArgs] as const
}

export function getDecodeCarEpiVinSpecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.epi>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDecodeCarEpiVinSpecsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.decode.car
        .epi(toValue(params))
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDecodeCarEpiVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.epi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.epi>['specs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDecodeCarEpiVinSpecsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car.epi>['specs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDecodeCarEpiVinSpecsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.decode.car
          .epi(toValue(params))
          .specs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDecodeCarNeovinVinSpecsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.neovin>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/neovin/{vin}/specs', toValue(params), keyArgs] as const
}

export function getDecodeCarNeovinVinSpecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.neovin>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDecodeCarNeovinVinSpecsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.decode.car
        .neovin(toValue(params))
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDecodeCarNeovinVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car.neovin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car.neovin>['specs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDecodeCarNeovinVinSpecsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car.neovin>['specs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDecodeCarNeovinVinSpecsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.decode.car
          .neovin(toValue(params))
          .specs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDecodeCarVinSpecsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['decode', '/decode/car/{vin}/specs', toValue(params), keyArgs] as const
}

export function getDecodeCarVinSpecsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car>[0]>,
  options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDecodeCarVinSpecsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.decode
        .car(toValue(params))
        .specs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDecodeCarVinSpecs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.decode.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.decode.car>['specs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDecodeCarVinSpecsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.decode.car>['specs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDecodeCarVinSpecsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.decode
          .car(toValue(params))
          .specs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHistoryCarUkVrmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/car/uk/{vrm}', toValue(params), keyArgs] as const
}

export function getHistoryCarUkVrmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0],
) {
  return {
    queryKey: computed(() => getHistoryCarUkVrmQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history.car
        .uk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHistoryCarUkVrm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car.uk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHistoryCarUkVrmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.car.uk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHistoryCarUkVrmQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history.car
          .uk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHistoryCarVinQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car>[0]>,
  options?: Parameters<ReturnType<typeof client.history.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/car/{vin}', toValue(params), keyArgs] as const
}

export function getHistoryCarVinQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car>[0]>,
  options?: Parameters<ReturnType<typeof client.history.car>['get']>[0],
) {
  return {
    queryKey: computed(() => getHistoryCarVinQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.history
        .car(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHistoryCarVin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.history.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.car>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHistoryCarVinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.car>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHistoryCarVinQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.history
          .car(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getImageCacheCarListingIDImageIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.image.cache.car>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.image.cache.car>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'image',
    '/image/cache/car/{listingID}/{imageID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getImageCacheCarListingIDImageIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.image.cache.car>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.image.cache.car>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0],
) {
  return {
    queryKey: computed(() => getImageCacheCarListingIDImageIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.image.cache
        .car(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImageCacheCarListingIDImageID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.image.cache.car>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.image.cache.car>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImageCacheCarListingIDImageIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.image.cache.car>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getImageCacheCarListingIDImageIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.image.cache
          .car(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarAuctionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}', toValue(params), keyArgs] as const
}

export function getListingCarAuctionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarAuctionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .auction(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarAuctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarAuctionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarAuctionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .auction(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarAuctionIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingCarAuctionIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarAuctionIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .auction(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarAuctionIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarAuctionIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarAuctionIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .auction(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarAuctionIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/auction/{id}/media', toValue(params), keyArgs] as const
}

export function getListingCarAuctionIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarAuctionIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .auction(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarAuctionIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.auction>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.auction>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarAuctionIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.auction>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarAuctionIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .auction(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarFsboIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}', toValue(params), keyArgs] as const
}

export function getListingCarFsboIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarFsboIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .fsbo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarFsboId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarFsboIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarFsboIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .fsbo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarFsboIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingCarFsboIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarFsboIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .fsbo(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarFsboIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarFsboIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarFsboIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .fsbo(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarFsboIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/fsbo/{id}/media', toValue(params), keyArgs] as const
}

export function getListingCarFsboIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarFsboIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .fsbo(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarFsboIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.fsbo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.fsbo>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarFsboIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.fsbo>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarFsboIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .fsbo(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarUkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}', toValue(params), keyArgs] as const
}

export function getListingCarUkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarUkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .uk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarUkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarUkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .uk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarUkIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingCarUkIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarUkIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .uk(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarUkIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarUkIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarUkIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .uk(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarUkIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/uk/{id}/media', toValue(params), keyArgs] as const
}

export function getListingCarUkIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarUkIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.car
        .uk(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarUkIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car.uk>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarUkIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car.uk>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarUkIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.car
          .uk(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}', toValue(params), keyArgs] as const
}

export function getListingCarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .car(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .car(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingCarIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .car(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .car(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingCarIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/car/{id}/media', toValue(params), keyArgs] as const
}

export function getListingCarIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingCarIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .car(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingCarIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.car>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.car>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingCarIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.car>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingCarIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .car(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingHeavyEquipmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}', toValue(params), keyArgs] as const
}

export function getListingHeavyEquipmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingHeavyEquipmentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing['heavy-equipment'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingHeavyEquipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingHeavyEquipmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingHeavyEquipmentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing['heavy-equipment'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingHeavyEquipmentIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingHeavyEquipmentIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingHeavyEquipmentIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing['heavy-equipment'](toValue(params)).extra.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingHeavyEquipmentIdExtra<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getListingHeavyEquipmentIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingHeavyEquipmentIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing['heavy-equipment'](toValue(params)).extra.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingHeavyEquipmentIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/heavy-equipment/{id}/media', toValue(params), keyArgs] as const
}

export function getListingHeavyEquipmentIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingHeavyEquipmentIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing['heavy-equipment'](toValue(params)).media.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListingHeavyEquipmentIdMedia<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.listing)['heavy-equipment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getListingHeavyEquipmentIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.listing)['heavy-equipment']>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingHeavyEquipmentIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing['heavy-equipment'](toValue(params)).media.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingMotorcycleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}', toValue(params), keyArgs] as const
}

export function getListingMotorcycleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingMotorcycleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .motorcycle(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingMotorcycleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingMotorcycleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingMotorcycleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .motorcycle(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingMotorcycleIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingMotorcycleIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingMotorcycleIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .motorcycle(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingMotorcycleIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingMotorcycleIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingMotorcycleIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .motorcycle(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingMotorcycleIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/motorcycle/{id}/media', toValue(params), keyArgs] as const
}

export function getListingMotorcycleIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingMotorcycleIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .motorcycle(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingMotorcycleIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.motorcycle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.motorcycle>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingMotorcycleIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.motorcycle>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingMotorcycleIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .motorcycle(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvUkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}', toValue(params), keyArgs] as const
}

export function getListingRvUkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvUkIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.rv
        .uk(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvUkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvUkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvUkIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.rv
          .uk(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvUkIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingRvUkIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvUkIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.rv
        .uk(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvUkIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvUkIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvUkIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.rv
          .uk(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvUkIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/uk/{id}/media', toValue(params), keyArgs] as const
}

export function getListingRvUkIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvUkIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing.rv
        .uk(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvUkIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv.uk>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv.uk>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvUkIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv.uk>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvUkIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing.rv
          .uk(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}', toValue(params), keyArgs] as const
}

export function getListingRvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .rv(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .rv(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvIdExtraQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}/extra', toValue(params), keyArgs] as const
}

export function getListingRvIdExtraQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvIdExtraQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .rv(toValue(params))
        .extra.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvIdExtra<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['extra']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvIdExtraQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['extra']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvIdExtraQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .rv(toValue(params))
          .extra.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListingRvIdMediaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['listing', '/listing/rv/{id}/media', toValue(params), keyArgs] as const
}

export function getListingRvIdMediaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0],
) {
  return {
    queryKey: computed(() => getListingRvIdMediaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.listing
        .rv(toValue(params))
        .media.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListingRvIdMedia<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.listing.rv>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.listing.rv>['media']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListingRvIdMediaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.listing.rv>['media']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListingRvIdMediaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.listing
          .rv(toValue(params))
          .media.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMdsCarQueryKey(options?: Parameters<typeof client.mds.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mds', '/mds/car', keyArgs] as const
}

export function getMdsCarQueryOptions(options?: Parameters<typeof client.mds.car.get>[0]) {
  return {
    queryKey: getMdsCarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mds.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMdsCar<
  TData = Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mds.car.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mds.car.get>>, { error: null }>['data'],
          ReturnType<typeof getMdsCarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mds.car.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMdsCarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mds.car.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPopularCarsQueryKey(options: Parameters<typeof client.popular.cars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['popular', '/popular/cars', keyArgs] as const
}

export function getPopularCarsQueryOptions(options: Parameters<typeof client.popular.cars.get>[0]) {
  return {
    queryKey: getPopularCarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.popular.cars.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePopularCars<
  TData = Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.popular.cars.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.popular.cars.get>>, { error: null }>['data'],
          ReturnType<typeof getPopularCarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.popular.cars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPopularCarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.popular.cars.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPredictCarPriceQueryKey(
  options: Parameters<typeof client.predict.car.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/price', keyArgs] as const
}

export function getPredictCarPriceQueryOptions(
  options: Parameters<typeof client.predict.car.price.get>[0],
) {
  return {
    queryKey: getPredictCarPriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predict.car.price.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredictCarPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.price.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.price.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.predict.car.price.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPredictCarPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predict.car.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictCarPriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predict.car.price.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPredictCarUkFmvQueryKey(
  options?: Parameters<typeof client.predict.car.uk.fmv.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/uk/fmv', keyArgs] as const
}

export function getPredictCarUkFmvQueryOptions(
  options?: Parameters<typeof client.predict.car.uk.fmv.get>[0],
) {
  return {
    queryKey: getPredictCarUkFmvQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predict.car.uk.fmv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredictCarUkFmv<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.fmv.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPredictCarUkFmvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predict.car.uk.fmv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictCarUkFmvQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predict.car.uk.fmv.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPredictCarUkPriceQueryKey(
  options?: Parameters<typeof client.predict.car.uk.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predict', '/predict/car/uk/price', keyArgs] as const
}

export function getPredictCarUkPriceQueryOptions(
  options?: Parameters<typeof client.predict.car.uk.price.get>[0],
) {
  return {
    queryKey: getPredictCarUkPriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predict.car.uk.price.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredictCarUkPrice<
  TData = Extract<
    Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predict.car.uk.price.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.predict.car.uk.price.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPredictCarUkPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.predict.car.uk.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictCarUkPriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predict.car.uk.price.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSalesCarQueryKey(options?: Parameters<typeof client.sales.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales/car', keyArgs] as const
}

export function getSalesCarQueryOptions(options?: Parameters<typeof client.sales.car.get>[0]) {
  return {
    queryKey: getSalesCarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sales.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSalesCar<
  TData = Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sales.car.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sales.car.get>>, { error: null }>['data'],
          ReturnType<typeof getSalesCarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sales.car.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSalesCarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sales.car.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarActiveQueryKey(
  options?: Parameters<typeof client.search.car.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/active', keyArgs] as const
}

export function getSearchCarActiveQueryOptions(
  options?: Parameters<typeof client.search.car.active.get>[0],
) {
  return {
    queryKey: getSearchCarActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostSearchCarActiveRank<
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.active.rank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchCarActiveRankMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostSearchCarActiveRankListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.car.active.rank.listings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchCarActiveRankListingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchCarAuctionActiveQueryKey(
  options?: Parameters<typeof client.search.car.auction.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/auction/active', keyArgs] as const
}

export function getSearchCarAuctionActiveQueryOptions(
  options?: Parameters<typeof client.search.car.auction.active.get>[0],
) {
  return {
    queryKey: getSearchCarAuctionActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.auction.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarAuctionActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.auction.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.auction.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarAuctionActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.auction.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarAuctionActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.auction.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/auto-complete', keyArgs] as const
}

export function getSearchCarAutoCompleteQueryOptions(
  options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0],
) {
  return {
    queryKey: getSearchCarAutoCompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.search.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarAutoCompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.car)['auto-complete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarAutoCompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car['auto-complete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarFsboActiveQueryKey(
  options?: Parameters<typeof client.search.car.fsbo.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/fsbo/active', keyArgs] as const
}

export function getSearchCarFsboActiveQueryOptions(
  options?: Parameters<typeof client.search.car.fsbo.active.get>[0],
) {
  return {
    queryKey: getSearchCarFsboActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.fsbo.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarFsboActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.fsbo.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarFsboActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.fsbo.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarFsboActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.fsbo.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarIncentiveOemQueryKey(
  options?: Parameters<typeof client.search.car.incentive.oem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/incentive/oem', keyArgs] as const
}

export function getSearchCarIncentiveOemQueryOptions(
  options?: Parameters<typeof client.search.car.incentive.oem.get>[0],
) {
  return {
    queryKey: getSearchCarIncentiveOemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.incentive.oem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarIncentiveOem<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.incentive.oem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarIncentiveOemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.incentive.oem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarIncentiveOemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.incentive.oem.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarRecentsQueryKey(
  options?: Parameters<typeof client.search.car.recents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/recents', keyArgs] as const
}

export function getSearchCarRecentsQueryOptions(
  options?: Parameters<typeof client.search.car.recents.get>[0],
) {
  return {
    queryKey: getSearchCarRecentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.recents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarRecents<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.recents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.recents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.recents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarRecentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.recents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarRecentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.recents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarUkActiveQueryKey(
  options?: Parameters<typeof client.search.car.uk.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/uk/active', keyArgs] as const
}

export function getSearchCarUkActiveQueryOptions(
  options?: Parameters<typeof client.search.car.uk.active.get>[0],
) {
  return {
    queryKey: getSearchCarUkActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.uk.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarUkActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarUkActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.uk.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarUkActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.uk.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchCarUkRecentsQueryKey(
  options?: Parameters<typeof client.search.car.uk.recents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/car/uk/recents', keyArgs] as const
}

export function getSearchCarUkRecentsQueryOptions(
  options?: Parameters<typeof client.search.car.uk.recents.get>[0],
) {
  return {
    queryKey: getSearchCarUkRecentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.car.uk.recents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCarUkRecents<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.car.uk.recents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.car.uk.recents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCarUkRecentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.car.uk.recents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCarUkRecentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.car.uk.recents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchHeavyEquipmentActiveQueryKey(
  options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/heavy-equipment/active', keyArgs] as const
}

export function getSearchHeavyEquipmentActiveQueryOptions(
  options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0],
) {
  return {
    queryKey: getSearchHeavyEquipmentActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search['heavy-equipment'].active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchHeavyEquipmentActive<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['active']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchHeavyEquipmentActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.search)['heavy-equipment']['active']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchHeavyEquipmentActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search['heavy-equipment'].active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchHeavyEquipmentAutoCompleteQueryKey(
  options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/heavy-equipment/auto-complete', keyArgs] as const
}

export function getSearchHeavyEquipmentAutoCompleteQueryOptions(
  options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0],
) {
  return {
    queryKey: getSearchHeavyEquipmentAutoCompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search['heavy-equipment']['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchHeavyEquipmentAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.search)['heavy-equipment']['auto-complete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchHeavyEquipmentAutoCompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search)['heavy-equipment']['auto-complete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchHeavyEquipmentAutoCompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search['heavy-equipment']['auto-complete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchMotorcycleActiveQueryKey(
  options?: Parameters<typeof client.search.motorcycle.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/motorcycle/active', keyArgs] as const
}

export function getSearchMotorcycleActiveQueryOptions(
  options?: Parameters<typeof client.search.motorcycle.active.get>[0],
) {
  return {
    queryKey: getSearchMotorcycleActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.motorcycle.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMotorcycleActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.motorcycle.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.motorcycle.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMotorcycleActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.motorcycle.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMotorcycleActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.motorcycle.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchMotorcycleAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/motorcycle/auto-complete', keyArgs] as const
}

export function getSearchMotorcycleAutoCompleteQueryOptions(
  options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0],
) {
  return {
    queryKey: getSearchMotorcycleAutoCompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.motorcycle['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMotorcycleAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.search.motorcycle)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMotorcycleAutoCompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.motorcycle)['auto-complete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMotorcycleAutoCompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.motorcycle['auto-complete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchRvActiveQueryKey(
  options?: Parameters<typeof client.search.rv.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/active', keyArgs] as const
}

export function getSearchRvActiveQueryOptions(
  options?: Parameters<typeof client.search.rv.active.get>[0],
) {
  return {
    queryKey: getSearchRvActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.rv.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchRvActive<
  TData = Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.rv.active.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchRvActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.rv.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchRvActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.rv.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchRvAutoCompleteQueryKey(
  options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/auto-complete', keyArgs] as const
}

export function getSearchRvAutoCompleteQueryOptions(
  options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0],
) {
  return {
    queryKey: getSearchRvAutoCompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.rv['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchRvAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.search.rv)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchRvAutoCompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.search.rv)['auto-complete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchRvAutoCompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.rv['auto-complete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchRvUkActiveQueryKey(
  options?: Parameters<typeof client.search.rv.uk.active.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/rv/uk/active', keyArgs] as const
}

export function getSearchRvUkActiveQueryOptions(
  options?: Parameters<typeof client.search.rv.uk.active.get>[0],
) {
  return {
    queryKey: getSearchRvUkActiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.rv.uk.active.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchRvUkActive<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.rv.uk.active.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.rv.uk.active.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchRvUkActiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.search.rv.uk.active.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchRvUkActiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.rv.uk.active.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpecsCarAutoCompleteQueryKey(
  options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['specs', '/specs/car/auto-complete', keyArgs] as const
}

export function getSpecsCarAutoCompleteQueryOptions(
  options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0],
) {
  return {
    queryKey: getSpecsCarAutoCompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.specs.car['auto-complete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpecsCarAutoComplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.specs.car)['auto-complete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSpecsCarAutoCompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.specs.car)['auto-complete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpecsCarAutoCompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.specs.car['auto-complete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSpecsCarTermsQueryKey(
  options: Parameters<typeof client.specs.car.terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['specs', '/specs/car/terms', keyArgs] as const
}

export function getSpecsCarTermsQueryOptions(
  options: Parameters<typeof client.specs.car.terms.get>[0],
) {
  return {
    queryKey: getSpecsCarTermsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.specs.car.terms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSpecsCarTerms<
  TData = Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.specs.car.terms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.specs.car.terms.get>>, { error: null }>['data'],
          ReturnType<typeof getSpecsCarTermsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.specs.car.terms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSpecsCarTermsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.specs.car.terms.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCarQueryKey(options?: Parameters<typeof client.stats.car.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stats', '/stats/car', keyArgs] as const
}

export function getStatsCarQueryOptions(options?: Parameters<typeof client.stats.car.get>[0]) {
  return {
    queryKey: getStatsCarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.car.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsCar<
  TData = Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.car.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.car.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsCarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.car.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsCarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.car.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
