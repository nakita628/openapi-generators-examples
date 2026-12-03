import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller'] as const
}

export function useGetApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration['window-to-change-seller'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration['window-to-change-seller'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller', 'POST'] as const
}

export function usePostApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[0]
      options: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPvtConfigurationWindowToChangeSellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >[0]
        options: Parameters<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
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
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[0]
            options: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pvt.configuration[
          'window-to-change-seller'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOmsPvtAdminReportsCompletedKey() {
  return ['api', '/api/oms/pvt/admin/reports/completed'] as const
}

export function useGetApiOmsPvtAdminReportsCompleted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.admin.reports.completed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtAdminReportsCompletedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.admin.reports.completed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtAdminReportsCompleted<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.admin.reports.completed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtAdminReportsCompletedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.completed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.admin.reports.completed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOmsPvtAdminReportsInprogressKey() {
  return ['api', '/api/oms/pvt/admin/reports/inprogress'] as const
}

export function useGetApiOmsPvtAdminReportsInprogress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.admin.reports.inprogress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtAdminReportsInprogressKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.admin.reports.inprogress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtAdminReportsInprogress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.admin.reports.inprogress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtAdminReportsInprogressKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.admin.reports.inprogress.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.admin.reports.inprogress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOmsPvtFeedOrdersStatusKey(
  options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/pvt/feed/orders/status', keyArgs] as const
}

export function useGetApiOmsPvtFeedOrdersStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtFeedOrdersStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.feed.orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtFeedOrdersStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.feed.orders.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtFeedOrdersStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.oms.pvt.feed.orders.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.feed.orders.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOmsPvtOrdersKey(
  options: Parameters<typeof client.api.oms.pvt.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/pvt/orders', keyArgs] as const
}

export function useGetApiOmsPvtOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.pvt.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.oms.pvt.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOmsPvtOrdersOrderIdKey(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
) {
  return ['api', '/api/oms/pvt/orders/{orderId}', params] as const
}

export function useGetApiOmsPvtOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdCancelKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/cancel', 'POST'] as const
}

export function usePostApiOmsPvtOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdChangesKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/changes', 'POST'] as const
}

export function usePostApiOmsPvtOrdersOrderIdChanges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['changes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .changes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOmsPvtOrdersOrderIdConversationMessageKey(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: Parameters<
    ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/pvt/orders/{orderId}/conversation-message', params, keyArgs] as const
}

export function useGetApiOmsPvtOrdersOrderIdConversationMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdConversationMessageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          ['conversation-message'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtOrdersOrderIdConversationMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdConversationMessageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['conversation-message']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          ['conversation-message'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdInteractionsKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/interactions', 'POST'] as const
}

export function usePostApiOmsPvtOrdersOrderIdInteractions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdInteractionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']>[1]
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
              ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['interactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .interactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdInvoiceKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice', 'POST'] as const
}

export function usePostApiOmsPvtOrdersOrderIdInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .invoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}', 'PATCH'] as const
}

export function usePatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  params2: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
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
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .invoice(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}/tracking', 'PUT'] as const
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
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  params2: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTrackingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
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
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['invoice']>['tracking']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .invoice(params2)
          .tracking.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOmsPvtOrdersOrderIdPaymentTransactionKey(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
) {
  return ['api', '/api/oms/pvt/orders/{orderId}/payment-transaction', params] as const
}

export function useGetApiOmsPvtOrdersOrderIdPaymentTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdPaymentTransactionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          ['payment-transaction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsPvtOrdersOrderIdPaymentTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsPvtOrdersOrderIdPaymentTransactionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['payment-transaction']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          ['payment-transaction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationKey() {
  return [
    'api',
    '/api/oms/pvt/orders/{orderId}/payments/{paymentId}/payment-notification',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  params2: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.api.oms.pvt.orders>['payments']
              >['payment-notification']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.oms.pvt.orders>['payments']
              >['payment-notification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          .payments(params2)
          ['payment-notification'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiOmsPvtOrdersOrderIdStartHandlingKey() {
  return ['api', '/api/oms/pvt/orders/{orderId}/start-handling', 'POST'] as const
}

export function usePostApiOmsPvtOrdersOrderIdStartHandling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.pvt.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOmsPvtOrdersOrderIdStartHandlingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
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
              ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.oms.pvt.orders>['start-handling']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.oms.pvt
          .orders(params)
          ['start-handling'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOmsUserOrdersKey(
  options: Parameters<typeof client.api.oms.user.orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/user/orders', keyArgs] as const
}

export function useGetApiOmsUserOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.user.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsUserOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.user.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsUserOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.oms.user.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsUserOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.oms.user.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.user.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOmsUserOrdersOrderIdKey(
  params: Parameters<typeof client.api.oms.user.orders>[0],
  options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/oms/user/orders/{orderId}', params, keyArgs] as const
}

export function useGetApiOmsUserOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.user.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsUserOrdersOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.user.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOmsUserOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.oms.user.orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.oms.user.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOmsUserOrdersOrderIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.oms.user.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.oms.user.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersExpressionsJsonataKey() {
  return ['api', '/api/orders/expressions/jsonata', 'POST'] as const
}

export function usePostApiOrdersExpressionsJsonata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.expressions.jsonata.post>[0]
      options: Parameters<typeof client.api.orders.expressions.jsonata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersExpressionsJsonataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.expressions.jsonata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.expressions.jsonata.post>[0]
        options: Parameters<typeof client.api.orders.expressions.jsonata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.expressions.jsonata.post>[0]
            options: Parameters<typeof client.api.orders.expressions.jsonata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.expressions.jsonata.post(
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

export function getGetApiOrdersFeedKey(options: Parameters<typeof client.api.orders.feed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/feed', keyArgs] as const
}

export function useGetApiOrdersFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.feed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersFeedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.feed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.feed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersFeedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.orders.feed.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.feed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersFeedKey() {
  return ['api', '/api/orders/feed', 'POST'] as const
}

export function usePostApiOrdersFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.feed.post>[0]
      options: Parameters<typeof client.api.orders.feed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersFeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.orders.feed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.feed.post>[0]
        options: Parameters<typeof client.api.orders.feed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.feed.post>[0]
            options: Parameters<typeof client.api.orders.feed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.feed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOrdersFeedConfigKey() {
  return ['api', '/api/orders/feed/config'] as const
}

export function useGetApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.feed.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersFeedConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.feed.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.feed.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.feed.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.feed.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersFeedConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.feed.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.feed.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersFeedConfigKey() {
  return ['api', '/api/orders/feed/config', 'POST'] as const
}

export function usePostApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.feed.config.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.feed.config.post>[0]
      options: Parameters<typeof client.api.orders.feed.config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersFeedConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.feed.config.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.feed.config.post>[0]
        options: Parameters<typeof client.api.orders.feed.config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.feed.config.post>[0]
            options: Parameters<typeof client.api.orders.feed.config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.feed.config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiOrdersFeedConfigKey() {
  return ['api', '/api/orders/feed/config', 'DELETE'] as const
}

export function useDeleteApiOrdersFeedConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.orders.feed.config.delete>[0]
      options: Parameters<typeof client.api.orders.feed.config.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiOrdersFeedConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.feed.config.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.orders.feed.config.delete>[0]
        options: Parameters<typeof client.api.orders.feed.config.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.orders.feed.config.delete>[0]
            options: Parameters<typeof client.api.orders.feed.config.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.feed.config.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiOrdersHookConfigKey(
  options: Parameters<typeof client.api.orders.hook.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/orders/hook/config', keyArgs] as const
}

export function useGetApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.hook.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.hook.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersHookConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.hook.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.hook.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.orders.hook.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.orders.hook.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiOrdersHookConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.hook.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.orders.hook.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOrdersHookConfigKey() {
  return ['api', '/api/orders/hook/config', 'POST'] as const
}

export function usePostApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.hook.config.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.orders.hook.config.post>[0]
      options: Parameters<typeof client.api.orders.hook.config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOrdersHookConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.hook.config.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.orders.hook.config.post>[0]
        options: Parameters<typeof client.api.orders.hook.config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.orders.hook.config.post>[0]
            options: Parameters<typeof client.api.orders.hook.config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.hook.config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiOrdersHookConfigKey() {
  return ['api', '/api/orders/hook/config', 'DELETE'] as const
}

export function useDeleteApiOrdersHookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.orders.hook.config.delete>[0]
      options: Parameters<typeof client.api.orders.hook.config.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiOrdersHookConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.orders.hook.config.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.orders.hook.config.delete>[0]
        options: Parameters<typeof client.api.orders.hook.config.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.orders.hook.config.delete>[0]
            options: Parameters<typeof client.api.orders.hook.config.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.orders.hook.config.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
