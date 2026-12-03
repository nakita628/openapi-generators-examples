import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActivityLogsKey() {
  return ['activity_logs'] as const
}

export function getAddOnsKey() {
  return ['add_ons'] as const
}

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getApiLogsKey() {
  return ['api_logs'] as const
}

export function getAppliedCouponsKey() {
  return ['applied_coupons'] as const
}

export function getBillableMetricsKey() {
  return ['billable_metrics'] as const
}

export function getBillingEntitiesKey() {
  return ['billing_entities'] as const
}

export function getCouponsKey() {
  return ['coupons'] as const
}

export function getCreditNotesKey() {
  return ['credit_notes'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeaturesKey() {
  return ['features'] as const
}

export function getFeesKey() {
  return ['fees'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getOrderFormsKey() {
  return ['order_forms'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPaymentReceiptsKey() {
  return ['payment_receipts'] as const
}

export function getPaymentRequestsKey() {
  return ['payment_requests'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getQuoteVersionsKey() {
  return ['quote_versions'] as const
}

export function getQuotesKey() {
  return ['quotes'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTaxesKey() {
  return ['taxes'] as const
}

export function getUsageAttributionTypesKey() {
  return ['usage_attribution_types'] as const
}

export function getWalletTransactionsKey() {
  return ['wallet_transactions'] as const
}

export function getWalletsKey() {
  return ['wallets'] as const
}

export function getWebhookEndpointsKey() {
  return ['webhook_endpoints'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getGetBillingEntitiesKey() {
  return ['billing_entities', '/billing_entities'] as const
}

export function useGetBillingEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingEntitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billing_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBillingEntitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billing_entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBillingEntitiesKey() {
  return ['billing_entities', '/billing_entities', 'POST'] as const
}

export function usePostBillingEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.billing_entities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billing_entities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billing_entities.post>[0]
      options?: Parameters<typeof client.billing_entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billing_entities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billing_entities.post>[0]
        options?: Parameters<typeof client.billing_entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billing_entities.post>[0]
            options?: Parameters<typeof client.billing_entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing_entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillingEntitiesCodeKey(
  params: Parameters<typeof client.billing_entities>[0],
) {
  return ['billing_entities', '/billing_entities/{code}', params] as const
}

export function useGetBillingEntitiesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingEntitiesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingEntitiesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billing_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingEntitiesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billing_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBillingEntitiesCodeKey() {
  return ['billing_entities', '/billing_entities/{code}', 'PUT'] as const
}

export function usePutBillingEntitiesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billing_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billing_entities>['put']>[0]
        options?: Parameters<ReturnType<typeof client.billing_entities>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillingEntitiesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billing_entities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billing_entities>['put']>[0]
        options?: Parameters<ReturnType<typeof client.billing_entities>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.billing_entities>['put']>[0]
            options?: Parameters<ReturnType<typeof client.billing_entities>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billing_entities(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActivityLogsKey(options?: Parameters<typeof client.activity_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity_logs', '/activity_logs', keyArgs] as const
}

export function useGetActivityLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.activity_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActivityLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.activity_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActivityLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.activity_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.activity_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActivityLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.activity_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.activity_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetActivityLogsActivityIdKey(
  params: Parameters<typeof client.activity_logs>[0],
) {
  return ['activity_logs', '/activity_logs/{activity_id}', params] as const
}

export function useGetActivityLogsActivityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activity_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActivityLogsActivityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.activity_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActivityLogsActivityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.activity_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.activity_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActivityLogsActivityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.activity_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.activity_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAddOnsKey(options?: Parameters<typeof client.add_ons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['add_ons', '/add_ons', keyArgs] as const
}

export function useGetAddOns<
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.add_ons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddOnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.add_ons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddOns<
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.add_ons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAddOnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.add_ons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.add_ons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAddOnsKey() {
  return ['add_ons', '/add_ons', 'POST'] as const
}

export function usePostAddOns<
  TError = Exclude<Awaited<ReturnType<typeof client.add_ons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.add_ons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.add_ons.post>[0]
      options?: Parameters<typeof client.add_ons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddOnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.add_ons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.add_ons.post>[0]
        options?: Parameters<typeof client.add_ons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.add_ons.post>[0]
            options?: Parameters<typeof client.add_ons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.add_ons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAddOnsCodeKey(params: Parameters<typeof client.add_ons>[0]) {
  return ['add_ons', '/add_ons/{code}', params] as const
}

export function useGetAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAddOnsCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.add_ons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.add_ons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAddOnsCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.add_ons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAddOnsCodeKey() {
  return ['add_ons', '/add_ons/{code}', 'PUT'] as const
}

export function usePutAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.add_ons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.add_ons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAddOnsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.add_ons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.add_ons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.add_ons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.add_ons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.add_ons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAddOnsCodeKey() {
  return ['add_ons', '/add_ons/{code}', 'DELETE'] as const
}

export function useDeleteAddOnsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.add_ons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.add_ons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.add_ons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAddOnsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.add_ons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.add_ons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.add_ons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.add_ons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.add_ons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.add_ons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLogsKey(options?: Parameters<typeof client.api_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_logs', '/api_logs', keyArgs] as const
}

export function useGetApiLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api_logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLogsRequestIdKey(params: Parameters<typeof client.api_logs>[0]) {
  return ['api_logs', '/api_logs/{request_id}', params] as const
}

export function useGetApiLogsRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogsRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLogsRequestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLogsRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsGrossRevenueKey(
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/gross_revenue', keyArgs] as const
}

export function useGetAnalyticsGrossRevenue<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsGrossRevenueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.gross_revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsGrossRevenue<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.gross_revenue.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsGrossRevenueKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.gross_revenue.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.gross_revenue.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsInvoiceCollectionKey(
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoice_collection', keyArgs] as const
}

export function useGetAnalyticsInvoiceCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsInvoiceCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.invoice_collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsInvoiceCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.invoice_collection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsInvoiceCollectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.invoice_collection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.invoice_collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsInvoicedUsageKey(
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/invoiced_usage', keyArgs] as const
}

export function useGetAnalyticsInvoicedUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsInvoicedUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.invoiced_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsInvoicedUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.invoiced_usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsInvoicedUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.invoiced_usage.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.invoiced_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsMrrKey(options?: Parameters<typeof client.analytics.mrr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/mrr', keyArgs] as const
}

export function useGetAnalyticsMrr<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.mrr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsMrrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.mrr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsMrr<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.mrr.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.mrr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsMrrKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analytics.mrr.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.mrr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsOverdueBalanceKey(
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/overdue_balance', keyArgs] as const
}

export function useGetAnalyticsOverdueBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsOverdueBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.overdue_balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsOverdueBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.overdue_balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsOverdueBalanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.analytics.overdue_balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.overdue_balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnalyticsUsageKey(
  options?: Parameters<typeof client.analytics.usage.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/usage', keyArgs] as const
}

export function useGetAnalyticsUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyticsUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analytics.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyticsUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analytics.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analytics.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppliedCouponsKey(
  options?: Parameters<typeof client.applied_coupons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['applied_coupons', '/applied_coupons', keyArgs] as const
}

export function useGetAppliedCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.applied_coupons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppliedCouponsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.applied_coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppliedCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.applied_coupons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppliedCouponsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.applied_coupons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.applied_coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppliedCouponsKey() {
  return ['applied_coupons', '/applied_coupons', 'POST'] as const
}

export function usePostAppliedCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.applied_coupons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.applied_coupons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.applied_coupons.post>[0]
      options?: Parameters<typeof client.applied_coupons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppliedCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.applied_coupons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.applied_coupons.post>[0]
        options?: Parameters<typeof client.applied_coupons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.applied_coupons.post>[0]
            options?: Parameters<typeof client.applied_coupons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.applied_coupons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillableMetricsKey(
  options?: Parameters<typeof client.billable_metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billable_metrics', '/billable_metrics', keyArgs] as const
}

export function useGetBillableMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billable_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillableMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billable_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillableMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.billable_metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillableMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.billable_metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billable_metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBillableMetricsKey() {
  return ['billable_metrics', '/billable_metrics', 'POST'] as const
}

export function usePostBillableMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.billable_metrics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.billable_metrics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billable_metrics.post>[0]
      options?: Parameters<typeof client.billable_metrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillableMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.billable_metrics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billable_metrics.post>[0]
        options?: Parameters<typeof client.billable_metrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billable_metrics.post>[0]
            options?: Parameters<typeof client.billable_metrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billable_metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBillableMetricsEvaluateExpressionKey() {
  return ['billable_metrics', '/billable_metrics/evaluate_expression', 'POST'] as const
}

export function usePostBillableMetricsEvaluateExpression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.billable_metrics.evaluate_expression.post>[0]
      options?: Parameters<typeof client.billable_metrics.evaluate_expression.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillableMetricsEvaluateExpressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.billable_metrics.evaluate_expression.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.billable_metrics.evaluate_expression.post>[0]
        options?: Parameters<typeof client.billable_metrics.evaluate_expression.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.billable_metrics.evaluate_expression.post>[0]
            options?: Parameters<typeof client.billable_metrics.evaluate_expression.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.billable_metrics.evaluate_expression.post(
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

export function getGetBillableMetricsCodeKey(
  params: Parameters<typeof client.billable_metrics>[0],
) {
  return ['billable_metrics', '/billable_metrics/{code}', params] as const
}

export function useGetBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillableMetricsCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billable_metrics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.billable_metrics>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillableMetricsCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.billable_metrics(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBillableMetricsCodeKey() {
  return ['billable_metrics', '/billable_metrics/{code}', 'PUT'] as const
}

export function usePutBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billable_metrics>['put']>[0]
        options?: Parameters<ReturnType<typeof client.billable_metrics>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillableMetricsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.billable_metrics>['put']>[0]
        options?: Parameters<ReturnType<typeof client.billable_metrics>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.billable_metrics>['put']>[0]
            options?: Parameters<ReturnType<typeof client.billable_metrics>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billable_metrics(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBillableMetricsCodeKey() {
  return ['billable_metrics', '/billable_metrics/{code}', 'DELETE'] as const
}

export function useDeleteBillableMetricsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.billable_metrics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBillableMetricsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.billable_metrics>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.billable_metrics>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.billable_metrics(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeaturesKey(options?: Parameters<typeof client.features.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['features', '/features', keyArgs] as const
}

export function useGetFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFeaturesKey() {
  return ['features', '/features', 'POST'] as const
}

export function usePostFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.features.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.features.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.features.post>[0]
      options?: Parameters<typeof client.features.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.features.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.features.post>[0]
        options?: Parameters<typeof client.features.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.features.post>[0]
            options?: Parameters<typeof client.features.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.features.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeaturesCodeKey(params: Parameters<typeof client.features>[0]) {
  return ['features', '/features/{code}', params] as const
}

export function useGetFeaturesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeaturesCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeaturesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeaturesCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFeaturesCodeKey() {
  return ['features', '/features/{code}', 'PUT'] as const
}

export function usePutFeaturesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.features>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.features>['put']>[0]
        options?: Parameters<ReturnType<typeof client.features>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeaturesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.features>['put']>[0]
        options?: Parameters<ReturnType<typeof client.features>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.features>['put']>[0]
            options?: Parameters<ReturnType<typeof client.features>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.features(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeaturesCodeKey() {
  return ['features', '/features/{code}', 'DELETE'] as const
}

export function useDeleteFeaturesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.features>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.features>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeaturesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.features>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.features>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.features>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.features>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.features>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.features(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeaturesCodePrivilegesPrivilegeCodeKey() {
  return ['features', '/features/{code}/privileges/{privilege_code}', 'DELETE'] as const
}

export function useDeleteFeaturesCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.features>[0],
  params2: Parameters<ReturnType<typeof client.features>['privileges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeaturesCodePrivilegesPrivilegeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.features>['privileges']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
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
              ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.features>['privileges']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .features(params)
          .privileges(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCouponsKey(options?: Parameters<typeof client.coupons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['coupons', '/coupons', keyArgs] as const
}

export function useGetCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.coupons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.coupons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.coupons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCouponsKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function usePostCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.coupons.post>[0]
      options?: Parameters<typeof client.coupons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.coupons.post>[0]
        options?: Parameters<typeof client.coupons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.coupons.post>[0]
            options?: Parameters<typeof client.coupons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.coupons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCouponsCodeKey(params: Parameters<typeof client.coupons>[0]) {
  return ['coupons', '/coupons/{code}', params] as const
}

export function useGetCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCouponsCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.coupons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.coupons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCouponsCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.coupons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCouponsCodeKey() {
  return ['coupons', '/coupons/{code}', 'PUT'] as const
}

export function usePutCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCouponsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.coupons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.coupons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.coupons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCouponsCodeKey() {
  return ['coupons', '/coupons/{code}', 'DELETE'] as const
}

export function useDeleteCouponsCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.coupons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.coupons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.coupons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCouponsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.coupons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.coupons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.coupons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.coupons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.coupons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.coupons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesKey(options?: Parameters<typeof client.credit_notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credit_notes', '/credit_notes', keyArgs] as const
}

export function useGetCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.credit_notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.credit_notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.credit_notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCreditNotesKey() {
  return ['credit_notes', '/credit_notes', 'POST'] as const
}

export function usePostCreditNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit_notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit_notes.post>[0]
      options?: Parameters<typeof client.credit_notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.credit_notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit_notes.post>[0]
        options?: Parameters<typeof client.credit_notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit_notes.post>[0]
            options?: Parameters<typeof client.credit_notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit_notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditNotesLagoIdKey(params: Parameters<typeof client.credit_notes>[0]) {
  return ['credit_notes', '/credit_notes/{lago_id}', params] as const
}

export function useGetCreditNotesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit_notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCreditNotesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.credit_notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditNotesLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit_notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCreditNotesLagoIdKey() {
  return ['credit_notes', '/credit_notes/{lago_id}', 'PUT'] as const
}

export function usePutCreditNotesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.credit_notes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit_notes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesLagoIdDownloadKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/download', 'POST'] as const
}

export function usePostCreditNotesLagoIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesLagoIdDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['download']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesLagoIdDownloadXmlKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/download_xml', 'POST'] as const
}

export function usePostCreditNotesLagoIdDownloadXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesLagoIdDownloadXmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['download_xml']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['download_xml']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .download_xml.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesEstimateKey() {
  return ['credit_notes', '/credit_notes/estimate', 'POST'] as const
}

export function usePostCreditNotesEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.credit_notes.estimate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit_notes.estimate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.credit_notes.estimate.post>[0]
      options?: Parameters<typeof client.credit_notes.estimate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesEstimateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.credit_notes.estimate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.credit_notes.estimate.post>[0]
        options?: Parameters<typeof client.credit_notes.estimate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.credit_notes.estimate.post>[0]
            options?: Parameters<typeof client.credit_notes.estimate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit_notes.estimate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCreditNotesLagoIdVoidKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/void', 'PUT'] as const
}

export function usePutCreditNotesLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCreditNotesLagoIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['void']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['void']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.credit_notes(params).void.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreditNotesLagoIdMetadataKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'POST'] as const
}

export function usePostCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreditNotesLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCreditNotesLagoIdMetadataKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'DELETE'] as const
}

export function useDeleteCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCreditNotesLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .metadata.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCreditNotesLagoIdMetadataKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata', 'PATCH'] as const
}

export function usePatchCreditNotesLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCreditNotesLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.credit_notes>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.credit_notes>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCreditNotesLagoIdMetadataKeyKey() {
  return ['credit_notes', '/credit_notes/{lago_id}/metadata/{key}', 'DELETE'] as const
}

export function useDeleteCreditNotesLagoIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.credit_notes>[0],
  params2: Parameters<ReturnType<typeof client.credit_notes>['metadata']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCreditNotesLagoIdMetadataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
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
              ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.credit_notes>['metadata']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .credit_notes(params)
          .metadata(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersKey(options?: Parameters<typeof client.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers', keyArgs] as const
}

export function useGetCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersKey() {
  return ['customers', '/customers', 'POST'] as const
}

export function usePostCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.customers.post>[0]
      options?: Parameters<typeof client.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.customers.post>[0]
        options?: Parameters<typeof client.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.customers.post>[0]
            options?: Parameters<typeof client.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{external_customer_id}', params] as const
}

export function useGetCustomersExternalCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdKey() {
  return ['customers', '/customers/{external_customer_id}', 'DELETE'] as const
}

export function useDeleteCustomersExternalCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdAppliedCouponsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/applied_coupons',
    params,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdAppliedCoupons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdAppliedCouponsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).applied_coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdAppliedCoupons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['applied_coupons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdAppliedCouponsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['applied_coupons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).applied_coupons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/applied_coupons/{applied_coupon_id}',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['applied_coupons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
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
              ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['applied_coupons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .applied_coupons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdCreditNotesKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/credit_notes', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdCreditNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).credit_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdCreditNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['credit_notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdCreditNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['credit_notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).credit_notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdInvoicesKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/invoices', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['invoices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdInvoicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['invoices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdPaymentsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/payments', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdPayments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdPaymentRequestsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_requests',
    params,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdPaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdPaymentRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payment_requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdPortalUrlKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{external_customer_id}/portal_url', params] as const
}

export function useGetCustomersExternalCustomerIdPortalUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPortalUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).portal_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdPortalUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['portal_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPortalUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['portal_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).portal_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdSubscriptionsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/subscriptions', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdWalletsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/wallets', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdWallets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).wallets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdWallets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['wallets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).wallets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersExternalCustomerIdWalletsKey() {
  return ['customers', '/customers/{external_customer_id}/wallets', 'POST'] as const
}

export function usePostCustomersExternalCustomerIdWallets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersExternalCustomerIdWalletsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['wallets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['wallets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.customers(params).wallets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdWalletsCodeKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
) {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', params, params2] as const
}

export function useGetCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).wallets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).wallets(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersExternalCustomerIdWalletsCodeKey() {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', 'PUT'] as const
}

export function usePutCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersExternalCustomerIdWalletsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdWalletsCodeKey() {
  return ['customers', '/customers/{external_customer_id}/wallets/{code}', 'DELETE'] as const
}

export function useDeleteCustomersExternalCustomerIdWalletsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdWalletsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'POST',
  ] as const
}

export function usePostCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersExternalCustomerIdWalletsWalletCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .metadata.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata',
    'PATCH',
  ] as const
}

export function usePatchCustomersExternalCustomerIdWalletsWalletCodeMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCustomersExternalCustomerIdWalletsWalletCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/metadata/{key}',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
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
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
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
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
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
                ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['metadata']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .metadata(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    'POST',
  ] as const
}

export function usePostCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersExternalCustomerIdWalletsWalletCodeAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeAlerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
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
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
) {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    'PUT',
  ] as const
}

export function usePutCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['put']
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
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/wallets/{wallet_code}/alerts/{code}',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['wallets']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']>['delete']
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
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.customers>['wallets']>['alerts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .wallets(params2)
          .alerts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdCurrentUsageKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/current_usage', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdCurrentUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdCurrentUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).current_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdCurrentUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['current_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdCurrentUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['current_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).current_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdProjectedUsageKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/projected_usage',
    params,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdProjectedUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdProjectedUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).projected_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdProjectedUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['projected_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdProjectedUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['projected_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).projected_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdPastUsageKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customers', '/customers/{external_customer_id}/past_usage', params, keyArgs] as const
}

export function useGetCustomersExternalCustomerIdPastUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPastUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).past_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdPastUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['past_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPastUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['past_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).past_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdAttributedUsageKey(
  params: Parameters<typeof client.customers>[0],
  options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/attributed_usage',
    params,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdAttributedUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdAttributedUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).attributed_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdAttributedUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.customers>['attributed_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdAttributedUsageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['attributed_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).attributed_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomersExternalCustomerIdCheckoutUrlKey() {
  return ['customers', '/customers/{external_customer_id}/checkout_url', 'POST'] as const
}

export function usePostCustomersExternalCustomerIdCheckoutUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomersExternalCustomerIdCheckoutUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['checkout_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[0]
        options?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[0]
            options?: Parameters<ReturnType<typeof client.customers>['checkout_url']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .checkout_url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomersExternalCustomerIdPaymentMethodsKey(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods',
    params,
    keyArgs,
  ] as const
}

export function useGetCustomersExternalCustomerIdPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentMethodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payment_methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomersExternalCustomerIdPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.customers>['payment_methods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomersExternalCustomerIdPaymentMethodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.customers>['payment_methods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.customers(params).payment_methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods/{lago_id}/set_as_default',
    'PUT',
  ] as const
}

export function usePutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.customers>['payment_methods']>['set_as_default']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.customers>['payment_methods']
            >['set_as_default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.customers>['payment_methods']
          >['set_as_default']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.customers>['payment_methods']
          >['set_as_default']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.customers>['payment_methods']
            >['set_as_default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.customers>['payment_methods']
          >['set_as_default']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.customers>['payment_methods']
          >['set_as_default']['put']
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
                ReturnType<typeof client.customers>['payment_methods']
              >['set_as_default']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.customers>['payment_methods']
              >['set_as_default']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .payment_methods(params2)
          .set_as_default.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdKey() {
  return [
    'customers',
    '/customers/{external_customer_id}/payment_methods/{lago_id}',
    'DELETE',
  ] as const
}

export function useDeleteCustomersExternalCustomerIdPaymentMethodsLagoId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['payment_methods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomersExternalCustomerIdPaymentMethodsLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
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
              ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.customers>['payment_methods']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .customers(params)
          .payment_methods(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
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

export function getPostEventsBatchKey() {
  return ['events', '/events/batch', 'POST'] as const
}

export function usePostEventsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.batch.post>[0]
      options?: Parameters<typeof client.events.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.batch.post>[0]
        options?: Parameters<typeof client.events.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.batch.post>[0]
            options?: Parameters<typeof client.events.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsEstimateFeesKey() {
  return ['events', '/events/estimate_fees', 'POST'] as const
}

export function usePostEventsEstimateFees<
  TError = Exclude<Awaited<ReturnType<typeof client.events.estimate_fees.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.estimate_fees.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.estimate_fees.post>[0]
      options?: Parameters<typeof client.events.estimate_fees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsEstimateFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.events.estimate_fees.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.estimate_fees.post>[0]
        options?: Parameters<typeof client.events.estimate_fees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.estimate_fees.post>[0]
            options?: Parameters<typeof client.events.estimate_fees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.estimate_fees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsEstimateInstantFeesKey() {
  return ['events', '/events/estimate_instant_fees', 'POST'] as const
}

export function usePostEventsEstimateInstantFees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.estimate_instant_fees.post>[0]
      options?: Parameters<typeof client.events.estimate_instant_fees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsEstimateInstantFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.events.estimate_instant_fees.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.estimate_instant_fees.post>[0]
        options?: Parameters<typeof client.events.estimate_instant_fees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.estimate_instant_fees.post>[0]
            options?: Parameters<typeof client.events.estimate_instant_fees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.estimate_instant_fees.post(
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

export function getPostEventsBatchEstimateInstantFeesKey() {
  return ['events', '/events/batch_estimate_instant_fees', 'POST'] as const
}

export function usePostEventsBatchEstimateInstantFees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.batch_estimate_instant_fees.post>[0]
      options?: Parameters<typeof client.events.batch_estimate_instant_fees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsBatchEstimateInstantFeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.events.batch_estimate_instant_fees.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.batch_estimate_instant_fees.post>[0]
        options?: Parameters<typeof client.events.batch_estimate_instant_fees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.batch_estimate_instant_fees.post>[0]
            options?: Parameters<typeof client.events.batch_estimate_instant_fees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.batch_estimate_instant_fees.post(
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

export function getGetEventsTransactionIdKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{transaction_id}', params] as const
}

export function useGetEventsTransactionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsTransactionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeesKey(options?: Parameters<typeof client.fees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fees', '/fees', keyArgs] as const
}

export function useGetFees<
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFees<
  TError = Exclude<Awaited<ReturnType<typeof client.fees.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFeesLagoIdKey(params: Parameters<typeof client.fees>[0]) {
  return ['fees', '/fees/{lago_id}', params] as const
}

export function useGetFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeesLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fees>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeesLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fees(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFeesLagoIdKey() {
  return ['fees', '/fees/{lago_id}', 'PUT'] as const
}

export function usePutFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.fees>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeesLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.fees>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.fees>['put']>[0]
        options?: Parameters<ReturnType<typeof client.fees>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.fees>['put']>[0]
            options?: Parameters<ReturnType<typeof client.fees>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fees(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeesLagoIdKey() {
  return ['fees', '/fees/{lago_id}', 'DELETE'] as const
}

export function useDeleteFeesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.fees>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fees>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fees>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeesLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fees>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.fees>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.fees>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.fees>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.fees>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fees(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesKey(options?: Parameters<typeof client.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices', keyArgs] as const
}

export function useGetInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvoicesKey() {
  return ['invoices', '/invoices', 'POST'] as const
}

export function usePostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invoices.post>[0]
      options?: Parameters<typeof client.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invoices.post>[0]
        options?: Parameters<typeof client.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invoices.post>[0]
            options?: Parameters<typeof client.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvoicesLagoIdKey(params: Parameters<typeof client.invoices>[0]) {
  return ['invoices', '/invoices/{lago_id}', params] as const
}

export function useGetInvoicesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvoicesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvoicesLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInvoicesLagoIdKey() {
  return ['invoices', '/invoices/{lago_id}', 'PUT'] as const
}

export function usePutInvoicesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInvoicesLagoIdKey() {
  return ['invoices', '/invoices/{lago_id}', 'DELETE'] as const
}

export function useDeleteInvoicesLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInvoicesLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdDownloadKey() {
  return ['invoices', '/invoices/{lago_id}/download', 'POST'] as const
}

export function usePostInvoicesLagoIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdDownloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['download']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['download']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).download.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdDownloadXmlKey() {
  return ['invoices', '/invoices/{lago_id}/download_xml', 'POST'] as const
}

export function usePostInvoicesLagoIdDownloadXml<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdDownloadXmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['download_xml']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['download_xml']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .invoices(params)
          .download_xml.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInvoicesLagoIdFinalizeKey() {
  return ['invoices', '/invoices/{lago_id}/finalize', 'PUT'] as const
}

export function usePutInvoicesLagoIdFinalize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesLagoIdFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['finalize']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['finalize']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).finalize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdLoseDisputeKey() {
  return ['invoices', '/invoices/{lago_id}/lose_dispute', 'POST'] as const
}

export function usePostInvoicesLagoIdLoseDispute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdLoseDisputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['lose_dispute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['lose_dispute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .invoices(params)
          .lose_dispute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInvoicesLagoIdRefreshKey() {
  return ['invoices', '/invoices/{lago_id}/refresh', 'PUT'] as const
}

export function usePutInvoicesLagoIdRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInvoicesLagoIdRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['refresh']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['refresh']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).refresh.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdRetryKey() {
  return ['invoices', '/invoices/{lago_id}/retry', 'POST'] as const
}

export function usePostInvoicesLagoIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdPaymentUrlKey() {
  return ['invoices', '/invoices/{lago_id}/payment_url', 'POST'] as const
}

export function usePostInvoicesLagoIdPaymentUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdPaymentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['payment_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['payment_url']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .invoices(params)
          .payment_url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesPreviewKey() {
  return ['invoices', '/invoices/preview', 'POST'] as const
}

export function usePostInvoicesPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invoices.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invoices.preview.post>[0]
      options?: Parameters<typeof client.invoices.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invoices.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invoices.preview.post>[0]
        options?: Parameters<typeof client.invoices.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invoices.preview.post>[0]
            options?: Parameters<typeof client.invoices.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdRetryPaymentKey() {
  return ['invoices', '/invoices/{lago_id}/retry_payment', 'POST'] as const
}

export function usePostInvoicesLagoIdRetryPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdRetryPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['retry_payment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['retry_payment']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .invoices(params)
          .retry_payment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvoicesLagoIdVoidKey() {
  return ['invoices', '/invoices/{lago_id}/void', 'POST'] as const
}

export function usePostInvoicesLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvoicesLagoIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invoices>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.invoices>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['void']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invoices(params).void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrderFormsKey(options?: Parameters<typeof client.order_forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order_forms', '/order_forms', keyArgs] as const
}

export function useGetOrderForms<
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.order_forms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order_forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderForms<
  TError = Exclude<Awaited<ReturnType<typeof client.order_forms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.order_forms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFormsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.order_forms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order_forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderFormsLagoIdKey(params: Parameters<typeof client.order_forms>[0]) {
  return ['order_forms', '/order_forms/{lago_id}', params] as const
}

export function useGetOrderFormsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFormsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order_forms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderFormsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.order_forms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFormsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.order_forms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderFormsLagoIdMarkAsSignedKey() {
  return ['order_forms', '/order_forms/{lago_id}/mark_as_signed', 'POST'] as const
}

export function usePostOrderFormsLagoIdMarkAsSigned<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderFormsLagoIdMarkAsSignedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[0]
            options?: Parameters<ReturnType<typeof client.order_forms>['mark_as_signed']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .order_forms(params)
          .mark_as_signed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderFormsLagoIdVoidKey() {
  return ['order_forms', '/order_forms/{lago_id}/void', 'POST'] as const
}

export function usePostOrderFormsLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.order_forms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderFormsLagoIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.order_forms>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.order_forms>['void']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.order_forms(params).void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrdersKey(options?: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders', keyArgs] as const
}

export function useGetOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrdersLagoIdKey(params: Parameters<typeof client.orders>[0]) {
  return ['orders', '/orders/{lago_id}', params] as const
}

export function useGetOrdersLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrdersLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrdersLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrdersLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersLagoIdExecuteKey() {
  return ['orders', '/orders/{lago_id}/execute', 'POST'] as const
}

export function usePostOrdersLagoIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersLagoIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.orders>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.orders>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.orders>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.orders>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.orders>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders(params).execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsKey() {
  return ['organizations', '/organizations'] as const
}

export function useGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsKey() {
  return ['organizations', '/organizations', 'PUT'] as const
}

export function usePutOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.put>[0]
      options?: Parameters<typeof client.organizations.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.put>[0]
        options?: Parameters<typeof client.organizations.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.put>[0]
            options?: Parameters<typeof client.organizations.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentReceiptsKey(
  options?: Parameters<typeof client.payment_receipts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_receipts', '/payment_receipts', keyArgs] as const
}

export function useGetPaymentReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.payment_receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentReceiptsLagoIdKey(
  params: Parameters<typeof client.payment_receipts>[0],
) {
  return ['payment_receipts', '/payment_receipts/{lago_id}', params] as const
}

export function useGetPaymentReceiptsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentReceiptsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentReceiptsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentReceiptsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentRequestsKey(
  options?: Parameters<typeof client.payment_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_requests', '/payment_requests', keyArgs] as const
}

export function useGetPaymentRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payment_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.payment_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentRequestsKey() {
  return ['payment_requests', '/payment_requests', 'POST'] as const
}

export function usePostPaymentRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payment_requests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payment_requests.post>[0]
      options?: Parameters<typeof client.payment_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payment_requests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payment_requests.post>[0]
        options?: Parameters<typeof client.payment_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payment_requests.post>[0]
            options?: Parameters<typeof client.payment_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payment_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentRequestsLagoIdKey(
  params: Parameters<typeof client.payment_requests>[0],
) {
  return ['payment_requests', '/payment_requests/{lago_id}', params] as const
}

export function useGetPaymentRequestsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentRequestsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentRequestsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payment_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentRequestsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payment_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payment_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPaymentsKey(options?: Parameters<typeof client.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payments', '/payments', keyArgs] as const
}

export function useGetPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentsKey() {
  return ['payments', '/payments', 'POST'] as const
}

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.post>[0]
      options?: Parameters<typeof client.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.post>[0]
        options?: Parameters<typeof client.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.post>[0]
            options?: Parameters<typeof client.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsLagoIdKey(params: Parameters<typeof client.payments>[0]) {
  return ['payments', '/payments/{lago_id}', params] as const
}

export function useGetPaymentsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlansKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function useGetPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlansKey() {
  return ['plans', '/plans', 'POST'] as const
}

export function usePostPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.plans.post>[0]
      options?: Parameters<typeof client.plans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.plans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.plans.post>[0]
        options?: Parameters<typeof client.plans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.plans.post>[0]
            options?: Parameters<typeof client.plans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{code}', params] as const
}

export function useGetPlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPlansCodeKey() {
  return ['plans', '/plans/{code}', 'PUT'] as const
}

export function usePutPlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPlansCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['put']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeKey() {
  return ['plans', '/plans/{code}', 'DELETE'] as const
}

export function useDeletePlansCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeEntitlementsKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{code}/entitlements', params] as const
}

export function useGetPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeEntitlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeEntitlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlansCodeEntitlementsKey() {
  return ['plans', '/plans/{code}/entitlements', 'POST'] as const
}

export function usePostPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansCodeEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['entitlements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).entitlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlansCodeEntitlementsKey() {
  return ['plans', '/plans/{code}/entitlements', 'PATCH'] as const
}

export function usePatchPlansCodeEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlansCodeEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['entitlements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['entitlements']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).entitlements.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeEntitlementsFeatureCodeKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
) {
  return ['plans', '/plans/{code}/entitlements/{feature_code}', params, params2] as const
}

export function useGetPlansCodeEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeEntitlementsFeatureCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).entitlements(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeEntitlementsFeatureCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).entitlements(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlansCodeEntitlementsFeatureCodeKey() {
  return ['plans', '/plans/{code}/entitlements/{feature_code}', 'DELETE'] as const
}

export function useDeletePlansCodeEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeEntitlementsFeatureCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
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
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .entitlements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeKey() {
  return [
    'plans',
    '/plans/{code}/entitlements/{feature_code}/privileges/{privilege_code}',
    'DELETE',
  ] as const
}

export function useDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['entitlements']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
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
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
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
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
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
                ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['entitlements']>['privileges']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .entitlements(params2)
          .privileges(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlansCodeMetadataKey() {
  return ['plans', '/plans/{code}/metadata', 'POST'] as const
}

export function usePostPlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeMetadataKey() {
  return ['plans', '/plans/{code}/metadata', 'DELETE'] as const
}

export function useDeletePlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['metadata']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).metadata.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlansCodeMetadataKey() {
  return ['plans', '/plans/{code}/metadata', 'PATCH'] as const
}

export function usePatchPlansCodeMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlansCodeMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeMetadataKeyKey() {
  return ['plans', '/plans/{code}/metadata/{key}', 'DELETE'] as const
}

export function useDeletePlansCodeMetadataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['metadata']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeMetadataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['metadata']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .metadata(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeChargesKey(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/charges', params, keyArgs] as const
}

export function useGetPlansCodeCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlansCodeChargesKey() {
  return ['plans', '/plans/{code}/charges', 'POST'] as const
}

export function usePostPlansCodeCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['charges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['charges']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansCodeChargesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['charges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['charges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['charges']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['charges']['post']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['charges']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).charges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeChargesChargeCodeKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
) {
  return ['plans', '/plans/{code}/charges/{charge_code}', params, params2] as const
}

export function useGetPlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).charges(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).charges(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPlansCodeChargesChargeCodeKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}', 'PUT'] as const
}

export function usePutPlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPlansCodeChargesChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeChargesChargeCodeKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}', 'DELETE'] as const
}

export function useDeletePlansCodeChargesChargeCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeChargesChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['charges']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeChargesChargeCodeFiltersKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/charges/{charge_code}/filters', params, params2, keyArgs] as const
}

export function useGetPlansCodeChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeFiltersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeFiltersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlansCodeChargesChargeCodeFiltersKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters', 'POST'] as const
}

export function usePostPlansCodeChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansCodeChargesChargeCodeFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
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
              ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['charges']>['filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeChargesChargeCodeFiltersFilterIdKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
) {
  return [
    'plans',
    '/plans/{code}/charges/{charge_code}/filters/{filter_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetPlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeFiltersFilterIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeChargesChargeCodeFiltersFilterIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPlansCodeChargesChargeCodeFiltersFilterIdKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters/{filter_id}', 'PUT'] as const
}

export function usePutPlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPlansCodeChargesChargeCodeFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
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
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeChargesChargeCodeFiltersFilterIdKey() {
  return ['plans', '/plans/{code}/charges/{charge_code}/filters/{filter_id}', 'DELETE'] as const
}

export function useDeletePlansCodeChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeChargesChargeCodeFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.plans>['charges']>['filters']>['delete']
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
                ReturnType<ReturnType<typeof client.plans>['charges']>['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.plans>['charges']>['filters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .charges(params2)
          .filters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeFixedChargesKey(
  params: Parameters<typeof client.plans>[0],
  options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans/{code}/fixed_charges', params, keyArgs] as const
}

export function useGetPlansCodeFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeFixedChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).fixed_charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeFixedChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).fixed_charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPlansCodeFixedChargesKey() {
  return ['plans', '/plans/{code}/fixed_charges', 'POST'] as const
}

export function usePostPlansCodeFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlansCodeFixedChargesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['fixed_charges']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[0]
        options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[0]
            options?: Parameters<ReturnType<typeof client.plans>['fixed_charges']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.plans(params).fixed_charges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansCodeFixedChargesFixedChargeCodeKey(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
) {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', params, params2] as const
}

export function useGetPlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeFixedChargesFixedChargeCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).fixed_charges(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlansCodeFixedChargesFixedChargeCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).fixed_charges(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPlansCodeFixedChargesFixedChargeCodeKey() {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', 'PUT'] as const
}

export function usePutPlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPlansCodeFixedChargesFixedChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .fixed_charges(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePlansCodeFixedChargesFixedChargeCodeKey() {
  return ['plans', '/plans/{code}/fixed_charges/{fixed_charge_code}', 'DELETE'] as const
}

export function useDeletePlansCodeFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.plans>[0],
  params2: Parameters<ReturnType<typeof client.plans>['fixed_charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlansCodeFixedChargesFixedChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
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
              ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.plans>['fixed_charges']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .plans(params)
          .fixed_charges(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotesKey(options?: Parameters<typeof client.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes', keyArgs] as const
}

export function useGetQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.quotes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesLagoIdKey(params: Parameters<typeof client.quotes>[0]) {
  return ['quotes', '/quotes/{lago_id}', params] as const
}

export function useGetQuotesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuotesLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetQuotesLagoIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuotesLagoIdVersionsKey(
  params: Parameters<typeof client.quotes>[0],
  options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotes', '/quotes/{lago_id}/versions', params, keyArgs] as const
}

export function useGetQuotesLagoIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesLagoIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotesLagoIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quotes>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotesLagoIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotes>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotes(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQuoteVersionsLagoIdKey(params: Parameters<typeof client.quote_versions>[0]) {
  return ['quote_versions', '/quote_versions/{lago_id}', params] as const
}

export function useGetQuoteVersionsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteVersionsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote_versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuoteVersionsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.quote_versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuoteVersionsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quote_versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuoteVersionsLagoIdApproveKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/approve', 'POST'] as const
}

export function usePostQuoteVersionsLagoIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteVersionsLagoIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quote_versions>['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quote_versions(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteVersionsLagoIdVoidKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/void', 'POST'] as const
}

export function usePostQuoteVersionsLagoIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteVersionsLagoIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quote_versions>['void']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quote_versions(params).void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuoteVersionsLagoIdCloneKey() {
  return ['quote_versions', '/quote_versions/{lago_id}/clone', 'POST'] as const
}

export function usePostQuoteVersionsLagoIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quote_versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuoteVersionsLagoIdCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quote_versions>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quote_versions>['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quote_versions(params)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function useGetSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubscriptionsKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function usePostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subscriptions.post>[0]
        options?: Parameters<typeof client.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}', params, keyArgs] as const
}

export function useGetSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdKey() {
  return ['subscriptions', '/subscriptions/{external_id}', 'PUT'] as const
}

export function usePutSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscriptions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdKey() {
  return ['subscriptions', '/subscriptions/{external_id}', 'DELETE'] as const
}

export function useDeleteSubscriptionsExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionsExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subscriptions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdLifetimeUsageKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{external_id}/lifetime_usage', params] as const
}

export function useGetSubscriptionsExternalIdLifetimeUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdLifetimeUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).lifetime_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdLifetimeUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdLifetimeUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).lifetime_usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdLifetimeUsageKey() {
  return ['subscriptions', '/subscriptions/{external_id}/lifetime_usage', 'PUT'] as const
}

export function usePutSubscriptionsExternalIdLifetimeUsage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdLifetimeUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subscriptions>['lifetime_usage']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['lifetime_usage']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .lifetime_usage.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdAlertsKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/alerts', params, keyArgs] as const
}

export function useGetSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdAlertsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdAlertsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).alerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubscriptionsExternalIdAlertsKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts', 'POST'] as const
}

export function usePostSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsExternalIdAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdAlertsKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts', 'DELETE'] as const
}

export function useDeleteSubscriptionsExternalIdAlerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionsExternalIdAlertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['alerts']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subscriptions>['alerts']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdAlertsCodeKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/alerts/{code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdAlertsCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdAlertsCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdAlertsCodeKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts/{code}', 'PUT'] as const
}

export function usePutSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdAlertsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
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
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdAlertsCodeKey() {
  return ['subscriptions', '/subscriptions/{external_id}/alerts/{code}', 'DELETE'] as const
}

export function useDeleteSubscriptionsExternalIdAlertsCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['alerts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionsExternalIdAlertsCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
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
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['alerts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .alerts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdEntitlementsKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/entitlements', params, keyArgs] as const
}

export function useGetSubscriptionsExternalIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSubscriptionsExternalIdEntitlementsKey() {
  return ['subscriptions', '/subscriptions/{external_id}/entitlements', 'PATCH'] as const
}

export function usePatchSubscriptionsExternalIdEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSubscriptionsExternalIdEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subscriptions>['entitlements']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.subscriptions>['entitlements']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .entitlements.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/entitlements/{feature_code}',
    'DELETE',
  ] as const
}

export function useDeleteSubscriptionsExternalIdEntitlementsFeatureCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionsExternalIdEntitlementsFeatureCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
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
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .entitlements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/entitlements/{feature_code}/privileges/{privilege_code}',
    'DELETE',
  ] as const
}

export function useDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['entitlements']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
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
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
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
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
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
                ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['entitlements']>['privileges']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .entitlements(params2)
          .privileges(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdFixedChargesKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/fixed_charges', params, keyArgs] as const
}

export function useGetSubscriptionsExternalIdFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdFixedChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).fixed_charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdFixedCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdFixedChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).fixed_charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdChargesKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{external_id}/charges', params, keyArgs] as const
}

export function useGetSubscriptionsExternalIdCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdCharges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subscriptions>['charges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subscriptions>['charges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subscriptions(params).charges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdChargesChargeCodeKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSubscriptionsExternalIdChargesChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdChargesChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdChargesChargeCodeKey() {
  return ['subscriptions', '/subscriptions/{external_id}/charges/{charge_code}', 'PUT'] as const
}

export function usePutSubscriptionsExternalIdChargesChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdChargesChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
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
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdChargesChargeCodeFiltersKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSubscriptionsExternalIdChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeFiltersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeFiltersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .filters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubscriptionsExternalIdChargesChargeCodeFiltersKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters',
    'POST',
  ] as const
}

export function usePostSubscriptionsExternalIdChargesChargeCodeFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubscriptionsExternalIdChargesChargeCodeFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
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
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .filters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
          .subscriptions(params)
          .charges(params2)
          .filters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey(
            params,
            params2,
            params3,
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
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
          .subscriptions(params)
          .charges(params2)
          .filters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    'PUT',
  ] as const
}

export function usePutSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .filters(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/charges/{charge_code}/filters/{filter_id}',
    'DELETE',
  ] as const
}

export function useDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['charges']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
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
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.subscriptions>['charges']>['filters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .charges(params2)
          .filters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubscriptionsExternalIdFixedChargesFixedChargeCodeKey(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdFixedChargesFixedChargeCodeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .fixed_charges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriptionsExternalIdFixedChargesFixedChargeCodeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .subscriptions(params)
          .fixed_charges(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeKey() {
  return [
    'subscriptions',
    '/subscriptions/{external_id}/fixed_charges/{fixed_charge_code}',
    'PUT',
  ] as const
}

export function usePutSubscriptionsExternalIdFixedChargesFixedChargeCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.subscriptions>['fixed_charges']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubscriptionsExternalIdFixedChargesFixedChargeCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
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
              ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.subscriptions>['fixed_charges']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subscriptions(params)
          .fixed_charges(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxesKey(options?: Parameters<typeof client.taxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['taxes', '/taxes', keyArgs] as const
}

export function useGetTaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.taxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.taxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.taxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTaxesKey() {
  return ['taxes', '/taxes', 'POST'] as const
}

export function usePostTaxes<
  TError = Exclude<Awaited<ReturnType<typeof client.taxes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.taxes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.taxes.post>[0]
      options?: Parameters<typeof client.taxes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.taxes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.taxes.post>[0]
        options?: Parameters<typeof client.taxes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.taxes.post>[0]
            options?: Parameters<typeof client.taxes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTaxesCodeKey(params: Parameters<typeof client.taxes>[0]) {
  return ['taxes', '/taxes/{code}', params] as const
}

export function useGetTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxesCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.taxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTaxesCodeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.taxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTaxesCodeKey() {
  return ['taxes', '/taxes/{code}', 'PUT'] as const
}

export function usePutTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.taxes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.taxes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTaxesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.taxes>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.taxes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.taxes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.taxes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.taxes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTaxesCodeKey() {
  return ['taxes', '/taxes/{code}', 'DELETE'] as const
}

export function useDeleteTaxesCode<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.taxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.taxes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTaxesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.taxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.taxes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.taxes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.taxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.taxes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.taxes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageAttributionTypesKey(
  options?: Parameters<typeof client.usage_attribution_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage_attribution_types', '/usage_attribution_types', keyArgs] as const
}

export function useGetUsageAttributionTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.usage_attribution_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageAttributionTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usage_attribution_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageAttributionTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.usage_attribution_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageAttributionTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.usage_attribution_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usage_attribution_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsageAttributionTypesKey() {
  return ['usage_attribution_types', '/usage_attribution_types', 'POST'] as const
}

export function usePostUsageAttributionTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.usage_attribution_types.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.usage_attribution_types.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.usage_attribution_types.post>[0]
      options?: Parameters<typeof client.usage_attribution_types.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsageAttributionTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.usage_attribution_types.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.usage_attribution_types.post>[0]
        options?: Parameters<typeof client.usage_attribution_types.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.usage_attribution_types.post>[0]
            options?: Parameters<typeof client.usage_attribution_types.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.usage_attribution_types.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsageAttributionTypesCodeKey(
  params: Parameters<typeof client.usage_attribution_types>[0],
) {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', params] as const
}

export function useGetUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageAttributionTypesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usage_attribution_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.usage_attribution_types>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsageAttributionTypesCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.usage_attribution_types(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsageAttributionTypesCodeKey() {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', 'PUT'] as const
}

export function usePutUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[0]
        options?: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsageAttributionTypesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[0]
        options?: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[0]
            options?: Parameters<ReturnType<typeof client.usage_attribution_types>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .usage_attribution_types(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsageAttributionTypesCodeKey() {
  return ['usage_attribution_types', '/usage_attribution_types/{code}', 'DELETE'] as const
}

export function useDeleteUsageAttributionTypesCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.usage_attribution_types>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsageAttributionTypesCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.usage_attribution_types>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.usage_attribution_types>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .usage_attribution_types(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletsKey(options?: Parameters<typeof client.wallets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wallets', '/wallets', keyArgs] as const
}

export function useGetWallets<
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWallets<
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wallets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.wallets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletsKey() {
  return ['wallets', '/wallets', 'POST'] as const
}

export function usePostWallets<
  TError = Exclude<Awaited<ReturnType<typeof client.wallets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallets.post>[0]
      options?: Parameters<typeof client.wallets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallets.post>[0]
        options?: Parameters<typeof client.wallets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallets.post>[0]
            options?: Parameters<typeof client.wallets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletsLagoIdKey(params: Parameters<typeof client.wallets>[0]) {
  return ['wallets', '/wallets/{lago_id}', params] as const
}

export function useGetWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletsLagoIdKey() {
  return ['wallets', '/wallets/{lago_id}', 'PUT'] as const
}

export function usePutWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletsLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wallets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.wallets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWalletsLagoIdKey() {
  return ['wallets', '/wallets/{lago_id}', 'DELETE'] as const
}

export function useDeleteWalletsLagoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWalletsLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wallets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wallets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletsLagoIdMetadataKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'POST'] as const
}

export function usePostWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletsLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallets>['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets(params).metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWalletsLagoIdMetadataKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'DELETE'] as const
}

export function useDeleteWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWalletsLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wallets>['metadata']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets(params).metadata.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletsLagoIdMetadataKey() {
  return ['wallets', '/wallets/{lago_id}/metadata', 'PATCH'] as const
}

export function usePatchWalletsLagoIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletsLagoIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.wallets>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallets(params).metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWalletsLagoIdMetadataKeyKey() {
  return ['wallets', '/wallets/{lago_id}/metadata/{key}', 'DELETE'] as const
}

export function useDeleteWalletsLagoIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  params2: Parameters<ReturnType<typeof client.wallets>['metadata']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWalletsLagoIdMetadataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.wallets>['metadata']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wallets(params)
          .metadata(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletTransactionsKey() {
  return ['wallet_transactions', '/wallet_transactions', 'POST'] as const
}

export function usePostWalletTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.wallet_transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.wallet_transactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wallet_transactions.post>[0]
      options?: Parameters<typeof client.wallet_transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.wallet_transactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wallet_transactions.post>[0]
        options?: Parameters<typeof client.wallet_transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wallet_transactions.post>[0]
            options?: Parameters<typeof client.wallet_transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet_transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletTransactionsLagoIdKey(
  params: Parameters<typeof client.wallet_transactions>[0],
) {
  return ['wallet_transactions', '/wallet_transactions/{lago_id}', params] as const
}

export function useGetWalletTransactionsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletTransactionsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletTransactionsLagoIdPaymentUrlKey() {
  return ['wallet_transactions', '/wallet_transactions/{lago_id}/payment_url', 'POST'] as const
}

export function usePostWalletTransactionsLagoIdPaymentUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.wallet_transactions>['payment_url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletTransactionsLagoIdPaymentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wallet_transactions>['payment_url']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.wallet_transactions>['payment_url']['post']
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
              ReturnType<typeof client.wallet_transactions>['payment_url']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.wallet_transactions>['payment_url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wallet_transactions(params)
          .payment_url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletTransactionsLagoIdConsumptionsKey(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/consumptions',
    params,
    keyArgs,
  ] as const
}

export function useGetWalletTransactionsLagoIdConsumptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdConsumptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .wallet_transactions(params)
          .consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletTransactionsLagoIdConsumptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdConsumptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['consumptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .wallet_transactions(params)
          .consumptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWalletTransactionsLagoIdFundingsKey(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet_transactions',
    '/wallet_transactions/{lago_id}/fundings',
    params,
    keyArgs,
  ] as const
}

export function useGetWalletTransactionsLagoIdFundings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdFundingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet_transactions(params).fundings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletTransactionsLagoIdFundings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallet_transactions>['fundings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletTransactionsLagoIdFundingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet_transactions>['fundings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet_transactions(params).fundings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWalletsLagoIdWalletTransactionsKey(
  params: Parameters<typeof client.wallets>[0],
  options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wallets', '/wallets/{lago_id}/wallet_transactions', params, keyArgs] as const
}

export function useGetWalletsLagoIdWalletTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsLagoIdWalletTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets(params).wallet_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletsLagoIdWalletTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wallets>['wallet_transactions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletsLagoIdWalletTransactionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallets>['wallet_transactions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallets(params).wallet_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksPublicKeyKey() {
  return ['webhooks', '/webhooks/public_key'] as const
}

export function useGetWebhooksPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.public_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.public_key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.public_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.public_key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.public_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.public_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.public_key.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.public_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhooksPublicKeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.public_key.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.public_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksJsonPublicKeyKey() {
  return ['webhooks', '/webhooks/json_public_key'] as const
}

export function useGetWebhooksJsonPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.json_public_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJsonPublicKeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.json_public_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksJsonPublicKey<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.json_public_key.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksJsonPublicKeyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.webhooks.json_public_key.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.json_public_key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookEndpointsKey(
  options?: Parameters<typeof client.webhook_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook_endpoints', '/webhook_endpoints', keyArgs] as const
}

export function useGetWebhookEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhook_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook_endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhookEndpointsKey() {
  return ['webhook_endpoints', '/webhook_endpoints', 'POST'] as const
}

export function usePostWebhookEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook_endpoints.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhook_endpoints.post>[0]
      options?: Parameters<typeof client.webhook_endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhook_endpoints.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhook_endpoints.post>[0]
        options?: Parameters<typeof client.webhook_endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhook_endpoints.post>[0]
            options?: Parameters<typeof client.webhook_endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook_endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookEndpointsLagoIdKey(
  params: Parameters<typeof client.webhook_endpoints>[0],
) {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', params] as const
}

export function useGetWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookEndpointsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhook_endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookEndpointsLagoIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook_endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhookEndpointsLagoIdKey() {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', 'PUT'] as const
}

export function usePutWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhookEndpointsLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhook_endpoints>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook_endpoints(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhookEndpointsLagoIdKey() {
  return ['webhook_endpoints', '/webhook_endpoints/{lago_id}', 'DELETE'] as const
}

export function useDeleteWebhookEndpointsLagoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook_endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhookEndpointsLagoIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook_endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhook_endpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook_endpoints(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
