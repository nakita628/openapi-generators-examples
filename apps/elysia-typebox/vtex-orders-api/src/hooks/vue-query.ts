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

export function getApiKey() {
  return ['api'] as const
}

export function getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller'] as const
}

export function getApiCheckoutPvtConfigurationWindowToChangeSellerQueryOptions(
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0],
) {
  return {
    queryKey: getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.checkout.pvt.configuration[
        'window-to-change-seller'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCheckoutPvtConfigurationWindowToChangeSeller<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.checkout.pvt.configuration[
          'window-to-change-seller'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller', 'POST'] as const
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[0]
      options: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pvt.configuration[
        'window-to-change-seller'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[0]
            options: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[1]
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
  const mutationDefaults = getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationOptions<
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

export function getApiOmsPvtAdminReportsCompletedQueryKey() {
  return ['api', '/api/oms/pvt/admin/reports/completed'] as const
}

export function getApiOmsPvtAdminReportsCompletedQueryOptions(
  options: Parameters<typeof client.api.oms.pvt.admin.reports.completed.get>[0],
) {
  return {
    queryKey: getApiOmsPvtAdminReportsCompletedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt.admin.reports.completed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtAdminReportsCompleted<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtAdminReportsCompletedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oms.pvt.admin.reports.completed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOmsPvtAdminReportsCompletedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt.admin.reports.completed.get({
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

export function getApiOmsPvtAdminReportsInprogressQueryKey() {
  return ['api', '/api/oms/pvt/admin/reports/inprogress'] as const
}

export function getApiOmsPvtAdminReportsInprogressQueryOptions(
  options: Parameters<typeof client.api.oms.pvt.admin.reports.inprogress.get>[0],
) {
  return {
    queryKey: getApiOmsPvtAdminReportsInprogressQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt.admin.reports.inprogress.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtAdminReportsInprogress<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtAdminReportsInprogressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oms.pvt.admin.reports.inprogress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOmsPvtAdminReportsInprogressQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt.admin.reports.inprogress.get({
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

export function getApiOmsPvtFeedOrdersStatusQueryKey(
  options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/pvt/feed/orders/status', keyArgs] as const
}

export function getApiOmsPvtFeedOrdersStatusQueryOptions(
  options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0],
) {
  return {
    queryKey: getApiOmsPvtFeedOrdersStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt.feed.orders.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtFeedOrdersStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtFeedOrdersStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOmsPvtFeedOrdersStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt.feed.orders.status.get({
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

export function getApiOmsPvtOrdersQueryKey(
  options: Parameters<typeof client.api.oms.pvt.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/pvt/orders', keyArgs] as const
}

export function getApiOmsPvtOrdersQueryOptions(
  options: Parameters<typeof client.api.oms.pvt.orders.get>[0],
) {
  return {
    queryKey: getApiOmsPvtOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oms.pvt.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOmsPvtOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt.orders.get({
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

export function getApiOmsPvtOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
) {
  return ['api', '/api/oms/pvt/orders/{orderId}', toValue(params)] as const
}

export function getApiOmsPvtOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOmsPvtOrdersOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOmsPvtOrdersOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiOmsPvtOrdersOrderIdCancelMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/cancel', 'POST'] as const
}

export function getPostApiOmsPvtOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[1]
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
  const mutationDefaults = getPostApiOmsPvtOrdersOrderIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOmsPvtOrdersOrderIdChangesMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/changes', 'POST'] as const
}

export function getPostApiOmsPvtOrdersOrderIdChangesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .changes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[1]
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
  const mutationDefaults = getPostApiOmsPvtOrdersOrderIdChangesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOmsPvtOrdersOrderIdConversationMessageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/oms/pvt/orders/{orderId}/conversation-message',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiOmsPvtOrdersOrderIdConversationMessageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiOmsPvtOrdersOrderIdConversationMessageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        ['conversation-message'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtOrdersOrderIdConversationMessage<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtOrdersOrderIdConversationMessageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiOmsPvtOrdersOrderIdConversationMessageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt
          .orders(toValue(params))
          ['conversation-message'].get({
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

export function getPostApiOmsPvtOrdersOrderIdInteractionsMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/interactions', 'POST'] as const
}

export function getPostApiOmsPvtOrdersOrderIdInteractionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdInteractionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .interactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdInteractions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']
            >[1]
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
  const mutationDefaults = getPostApiOmsPvtOrdersOrderIdInteractionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOmsPvtOrdersOrderIdInvoiceMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice', 'POST'] as const
}

export function getPostApiOmsPvtOrdersOrderIdInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[1]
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
  const mutationDefaults = getPostApiOmsPvtOrdersOrderIdInvoiceMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}', 'PATCH'] as const
}

export function getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .invoice(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}/tracking', 'PUT'] as const
}

export function getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .invoice(toValue(params2))
        .tracking.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTracking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.oms.pvt.orders>['invoice']
                >['tracking']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
            >[1]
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
  const mutationDefaults = getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOmsPvtOrdersOrderIdPaymentTransactionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
) {
  return ['api', '/api/oms/pvt/orders/{orderId}/payment-transaction', toValue(params)] as const
}

export function getApiOmsPvtOrdersOrderIdPaymentTransactionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiOmsPvtOrdersOrderIdPaymentTransactionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        ['payment-transaction'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsPvtOrdersOrderIdPaymentTransaction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsPvtOrdersOrderIdPaymentTransactionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOmsPvtOrdersOrderIdPaymentTransactionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.pvt
          .orders(toValue(params))
          ['payment-transaction'].get({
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

export function getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationMutationKey() {
  return [
    'api',
    '/api/oms/pvt/orders/{orderId}/payments/{paymentId}/payment-notification',
    'POST',
  ] as const
}

export function getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.oms.pvt.orders>['payments']
        >['payment-notification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.oms.pvt.orders>['payments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.oms.pvt.orders>['payments']
          >['payment-notification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.oms.pvt.orders>['payments']
        >['payment-notification']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.oms.pvt.orders>['payments']
        >['payment-notification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        .payments(toValue(params2))
        ['payment-notification'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.oms.pvt.orders>['payments']
        >['payment-notification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.oms.pvt.orders>['payments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.oms.pvt.orders>['payments']
                >['payment-notification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.oms.pvt.orders>['payments']
              >['payment-notification']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.oms.pvt.orders>['payments']
              >['payment-notification']['post']
            >[1]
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
  const mutationDefaults =
    getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOmsPvtOrdersOrderIdStartHandlingMutationKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/start-handling', 'POST'] as const
}

export function getPostApiOmsPvtOrdersOrderIdStartHandlingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOmsPvtOrdersOrderIdStartHandlingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oms.pvt
        .orders(toValue(params))
        ['start-handling'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOmsPvtOrdersOrderIdStartHandling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.pvt.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
            >[1]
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
  const mutationDefaults = getPostApiOmsPvtOrdersOrderIdStartHandlingMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOmsUserOrdersQueryKey(
  options: Parameters<typeof client.api.oms.user.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/user/orders', keyArgs] as const
}

export function getApiOmsUserOrdersQueryOptions(
  options: Parameters<typeof client.api.oms.user.orders.get>[0],
) {
  return {
    queryKey: getApiOmsUserOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.user.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsUserOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.oms.user.orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.oms.user.orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.oms.user.orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsUserOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.oms.user.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOmsUserOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.user.orders.get({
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

export function getApiOmsUserOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.user.orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/user/orders/{orderId}', toValue(params), keyArgs] as const
}

export function getApiOmsUserOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.user.orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOmsUserOrdersOrderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.oms.user
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOmsUserOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oms.user.orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOmsUserOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOmsUserOrdersOrderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.oms.user
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiOrdersExpressionsJsonataMutationKey() {
  return ['api', '/api/orders/expressions/jsonata', 'POST'] as const
}

export function getPostApiOrdersExpressionsJsonataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.expressions.jsonata.post>[0]
      options: Parameters<typeof client.api.orders.expressions.jsonata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersExpressionsJsonataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.expressions.jsonata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersExpressionsJsonata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.expressions.jsonata.post>[0]
            options: Parameters<typeof client.api.orders.expressions.jsonata.post>[1]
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
  const mutationDefaults = getPostApiOrdersExpressionsJsonataMutationOptions<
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

export function getApiOrdersFeedQueryKey(
  options: Parameters<typeof client.api.orders.feed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/feed', keyArgs] as const
}

export function getApiOrdersFeedQueryOptions(
  options: Parameters<typeof client.api.orders.feed.get>[0],
) {
  return {
    queryKey: getApiOrdersFeedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.orders.feed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrdersFeed<
  TData = Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
          ReturnType<typeof getApiOrdersFeedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.orders.feed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOrdersFeedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.orders.feed.get({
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

export function getPostApiOrdersFeedMutationKey() {
  return ['api', '/api/orders/feed', 'POST'] as const
}

export function getPostApiOrdersFeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.feed.post>[0]
      options: Parameters<typeof client.api.orders.feed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersFeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.feed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.orders.feed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.feed.post>[0]
            options: Parameters<typeof client.api.orders.feed.post>[1]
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
  const mutationDefaults = getPostApiOrdersFeedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrdersFeedConfigQueryKey() {
  return ['api', '/api/orders/feed/config'] as const
}

export function getApiOrdersFeedConfigQueryOptions(
  options: Parameters<typeof client.api.orders.feed.config.get>[0],
) {
  return {
    queryKey: getApiOrdersFeedConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.orders.feed.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrdersFeedConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.orders.feed.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.feed.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.orders.feed.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrdersFeedConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.orders.feed.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOrdersFeedConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.orders.feed.config.get({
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

export function getPostApiOrdersFeedConfigMutationKey() {
  return ['api', '/api/orders/feed/config', 'POST'] as const
}

export function getPostApiOrdersFeedConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.feed.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.feed.config.post>[0]
      options: Parameters<typeof client.api.orders.feed.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersFeedConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.feed.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.feed.config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.feed.config.post>[0]
            options: Parameters<typeof client.api.orders.feed.config.post>[1]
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
  const mutationDefaults = getPostApiOrdersFeedConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiOrdersFeedConfigMutationKey() {
  return ['api', '/api/orders/feed/config', 'DELETE'] as const
}

export function getDeleteApiOrdersFeedConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.orders.feed.config.delete>[0]
      options: Parameters<typeof client.api.orders.feed.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrdersFeedConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.feed.config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.orders.feed.config.delete>[0]
            options: Parameters<typeof client.api.orders.feed.config.delete>[1]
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
  const mutationDefaults = getDeleteApiOrdersFeedConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOrdersHookConfigQueryKey(
  options: Parameters<typeof client.api.orders.hook.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/hook/config', keyArgs] as const
}

export function getApiOrdersHookConfigQueryOptions(
  options: Parameters<typeof client.api.orders.hook.config.get>[0],
) {
  return {
    queryKey: getApiOrdersHookConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.orders.hook.config.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOrdersHookConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.orders.hook.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.hook.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.orders.hook.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOrdersHookConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.orders.hook.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOrdersHookConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.orders.hook.config.get({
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

export function getPostApiOrdersHookConfigMutationKey() {
  return ['api', '/api/orders/hook/config', 'POST'] as const
}

export function getPostApiOrdersHookConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.hook.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.orders.hook.config.post>[0]
      options: Parameters<typeof client.api.orders.hook.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOrdersHookConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.hook.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.hook.config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.orders.hook.config.post>[0]
            options: Parameters<typeof client.api.orders.hook.config.post>[1]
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
  const mutationDefaults = getPostApiOrdersHookConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiOrdersHookConfigMutationKey() {
  return ['api', '/api/orders/hook/config', 'DELETE'] as const
}

export function getDeleteApiOrdersHookConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.orders.hook.config.delete>[0]
      options: Parameters<typeof client.api.orders.hook.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiOrdersHookConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.orders.hook.config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.orders.hook.config.delete>[0]
            options: Parameters<typeof client.api.orders.hook.config.delete>[1]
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
  const mutationDefaults = getDeleteApiOrdersHookConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
