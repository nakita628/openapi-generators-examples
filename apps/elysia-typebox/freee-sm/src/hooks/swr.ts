import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdvanceReceiptsKey() {
  return ['advance_receipts'] as const
}

export function getBusinessesKey() {
  return ['businesses'] as const
}

export function getCostBudgetsKey() {
  return ['cost_budgets'] as const
}

export function getDeliveriesKey() {
  return ['deliveries'] as const
}

export function getMasterKey() {
  return ['master'] as const
}

export function getOtherCostsKey() {
  return ['other_costs'] as const
}

export function getPeriodicSalesKey() {
  return ['periodic_sales'] as const
}

export function getProcurementsKey() {
  return ['procurements'] as const
}

export function getPurchaseOrdersKey() {
  return ['purchase_orders'] as const
}

export function getQuotationsKey() {
  return ['quotations'] as const
}

export function getSalesKey() {
  return ['sales'] as const
}

export function getSalesOrdersKey() {
  return ['sales_orders'] as const
}

export function getSalesSchedulesKey() {
  return ['sales_schedules'] as const
}

export function getGetBusinessesKey(options: Parameters<typeof client.businesses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses', keyArgs] as const
}

export function useGetBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.businesses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.businesses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.businesses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBusinessesKey() {
  return ['businesses', '/businesses', 'POST'] as const
}

export function usePostBusinesses<
  TError = Exclude<Awaited<ReturnType<typeof client.businesses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.businesses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.businesses.post>[0]
      options?: Parameters<typeof client.businesses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.businesses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.businesses.post>[0]
        options?: Parameters<typeof client.businesses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.businesses.post>[0]
            options?: Parameters<typeof client.businesses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBusinessesIdKey(
  params: Parameters<typeof client.businesses>[0],
  options: Parameters<ReturnType<typeof client.businesses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['businesses', '/businesses/{id}', params, keyArgs] as const
}

export function useGetBusinessesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.businesses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBusinessesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.businesses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.businesses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBusinessesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.businesses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchBusinessesIdKey() {
  return ['businesses', '/businesses/{id}', 'PATCH'] as const
}

export function usePatchBusinessesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBusinessesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesIdCancellationKey() {
  return ['businesses', '/businesses/{id}/cancellation', 'POST'] as const
}

export function usePostBusinessesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .businesses(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesIdCloseKey() {
  return ['businesses', '/businesses/{id}/close', 'POST'] as const
}

export function usePostBusinessesIdClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['close']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['close']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesIdCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['close']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['close']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['close']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['close']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses(params).close.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBusinessesIdReopenKey() {
  return ['businesses', '/businesses/{id}/reopen', 'POST'] as const
}

export function usePostBusinessesIdReopen<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.businesses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBusinessesIdReopenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.businesses>['reopen']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[0]
        options?: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[0]
            options?: Parameters<ReturnType<typeof client.businesses>['reopen']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.businesses(params).reopen.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCostBudgetsKey(options: Parameters<typeof client.cost_budgets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets', keyArgs] as const
}

export function useGetCostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.cost_budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cost_budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.cost_budgets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostBudgetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cost_budgets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cost_budgets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCostBudgetsKey() {
  return ['cost_budgets', '/cost_budgets', 'POST'] as const
}

export function usePostCostBudgets<
  TError = Exclude<Awaited<ReturnType<typeof client.cost_budgets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cost_budgets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cost_budgets.post>[0]
      options?: Parameters<typeof client.cost_budgets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCostBudgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cost_budgets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cost_budgets.post>[0]
        options?: Parameters<typeof client.cost_budgets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cost_budgets.post>[0]
            options?: Parameters<typeof client.cost_budgets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cost_budgets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCostBudgetsIdKey(
  params: Parameters<typeof client.cost_budgets>[0],
  options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cost_budgets', '/cost_budgets/{id}', params, keyArgs] as const
}

export function useGetCostBudgetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cost_budgets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostBudgetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cost_budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCostBudgetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cost_budgets>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.cost_budgets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCostBudgetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cost_budgets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCostBudgetsIdKey() {
  return ['cost_budgets', '/cost_budgets/{id}', 'PATCH'] as const
}

export function usePatchCostBudgetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cost_budgets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCostBudgetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.cost_budgets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cost_budgets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCostBudgetsIdCancellationKey() {
  return ['cost_budgets', '/cost_budgets/{id}/cancellation', 'POST'] as const
}

export function usePostCostBudgetsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cost_budgets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCostBudgetsIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cost_budgets>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.cost_budgets>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .cost_budgets(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMasterBusinessPhasesKey(
  options: Parameters<typeof client.master.business_phases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/business_phases', keyArgs] as const
}

export function useGetMasterBusinessPhases<
  TError = Exclude<Awaited<ReturnType<typeof client.master.business_phases.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.business_phases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.business_phases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterBusinessPhasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.master.business_phases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.business_phases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterBusinessPhases<
  TError = Exclude<Awaited<ReturnType<typeof client.master.business_phases.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.business_phases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.business_phases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterBusinessPhasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.master.business_phases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.business_phases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterSalesProgressionsKey(
  options: Parameters<typeof client.master.sales_progressions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/sales_progressions', keyArgs] as const
}

export function useGetMasterSalesProgressions<
  TError = Exclude<Awaited<ReturnType<typeof client.master.sales_progressions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.sales_progressions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterSalesProgressionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.sales_progressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterSalesProgressions<
  TError = Exclude<Awaited<ReturnType<typeof client.master.sales_progressions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.sales_progressions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterSalesProgressionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.master.sales_progressions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.sales_progressions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterItemsKey(options: Parameters<typeof client.master.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/items', keyArgs] as const
}

export function useGetMasterItems<
  TError = Exclude<Awaited<ReturnType<typeof client.master.items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterItems<
  TError = Exclude<Awaited<ReturnType<typeof client.master.items.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.master.items.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterDealLineTypesKey(
  options: Parameters<typeof client.master.deal_line_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/deal_line_types', keyArgs] as const
}

export function useGetMasterDealLineTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.master.deal_line_types.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.deal_line_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.deal_line_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDealLineTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.deal_line_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterDealLineTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.master.deal_line_types.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.deal_line_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.deal_line_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterDealLineTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.master.deal_line_types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.deal_line_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterEmployeesKey(
  options: Parameters<typeof client.master.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/employees', keyArgs] as const
}

export function useGetMasterEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.master.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.master.employees.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.employees.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterEmployeesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.master.employees.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterMembersKey(options: Parameters<typeof client.master.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/members', keyArgs] as const
}

export function useGetMasterMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.master.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.master.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.master.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.master.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMasterCustomFieldsBusinessDefinitionsKey(
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['master', '/master/custom_fields/business/definitions', keyArgs] as const
}

export function useGetMasterCustomFieldsBusinessDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterCustomFieldsBusinessDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.master.custom_fields.business.definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMasterCustomFieldsBusinessDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.master.custom_fields.business.definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMasterCustomFieldsBusinessDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.master.custom_fields.business.definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.master.custom_fields.business.definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPurchaseOrdersKey(options: Parameters<typeof client.purchase_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders', keyArgs] as const
}

export function useGetPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.purchase_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.purchase_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPurchaseOrdersKey() {
  return ['purchase_orders', '/purchase_orders', 'POST'] as const
}

export function usePostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.purchase_orders.post>[0]
      options?: Parameters<typeof client.purchase_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPurchaseOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.purchase_orders.post>[0]
        options?: Parameters<typeof client.purchase_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.purchase_orders.post>[0]
            options?: Parameters<typeof client.purchase_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.purchase_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPurchaseOrdersIdKey(
  params: Parameters<typeof client.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders/{id}', params, keyArgs] as const
}

export function useGetPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPurchaseOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.purchase_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPurchaseOrdersIdKey() {
  return ['purchase_orders', '/purchase_orders/{id}', 'PATCH'] as const
}

export function usePatchPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPurchaseOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.purchase_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.purchase_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPurchaseOrdersIdCancellationKey() {
  return ['purchase_orders', '/purchase_orders/{id}/cancellation', 'POST'] as const
}

export function usePostPurchaseOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPurchaseOrdersIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.purchase_orders>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.purchase_orders>['cancellation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .purchase_orders(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotationsKey(options: Parameters<typeof client.quotations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations', keyArgs] as const
}

export function useGetQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.quotations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.quotations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostQuotationsKey() {
  return ['quotations', '/quotations', 'POST'] as const
}

export function usePostQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.quotations.post>[0]
      options?: Parameters<typeof client.quotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.quotations.post>[0]
        options?: Parameters<typeof client.quotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.quotations.post>[0]
            options?: Parameters<typeof client.quotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuotationsIdKey(
  params: Parameters<typeof client.quotations>[0],
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations/{id}', params, keyArgs] as const
}

export function useGetQuotationsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.quotations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuotationsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.quotations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuotationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.quotations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchQuotationsIdKey() {
  return ['quotations', '/quotations/{id}', 'PATCH'] as const
}

export function usePatchQuotationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchQuotationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.quotations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutQuotationsIdQuotationStatusKey() {
  return ['quotations', '/quotations/{id}/quotation_status', 'PUT'] as const
}

export function usePutQuotationsIdQuotationStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuotationsIdQuotationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['quotation_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['quotation_status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotations(params)
          .quotation_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuotationsIdCancellationKey() {
  return ['quotations', '/quotations/{id}/cancellation', 'POST'] as const
}

export function usePostQuotationsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.quotations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuotationsIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.quotations>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .quotations(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesOrdersKey(options: Parameters<typeof client.sales_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders', keyArgs] as const
}

export function useGetSalesOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sales_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSalesOrdersKey() {
  return ['sales_orders', '/sales_orders', 'POST'] as const
}

export function usePostSalesOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sales_orders.post>[0]
      options?: Parameters<typeof client.sales_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSalesOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sales_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sales_orders.post>[0]
        options?: Parameters<typeof client.sales_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sales_orders.post>[0]
            options?: Parameters<typeof client.sales_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesOrdersIdKey(
  params: Parameters<typeof client.sales_orders>[0],
  options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_orders', '/sales_orders/{id}', params, keyArgs] as const
}

export function useGetSalesOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSalesOrdersIdKey() {
  return ['sales_orders', '/sales_orders/{id}', 'PATCH'] as const
}

export function usePatchSalesOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSalesOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSalesOrdersIdCancellationKey() {
  return ['sales_orders', '/sales_orders/{id}/cancellation', 'POST'] as const
}

export function usePostSalesOrdersIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSalesOrdersIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_orders>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sales_orders>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sales_orders(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeliveriesKey(options: Parameters<typeof client.deliveries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries', keyArgs] as const
}

export function useGetDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deliveries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.deliveries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.deliveries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deliveries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeliveriesKey() {
  return ['deliveries', '/deliveries', 'POST'] as const
}

export function usePostDeliveries<
  TError = Exclude<Awaited<ReturnType<typeof client.deliveries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deliveries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deliveries.post>[0]
      options?: Parameters<typeof client.deliveries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeliveriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deliveries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deliveries.post>[0]
        options?: Parameters<typeof client.deliveries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deliveries.post>[0]
            options?: Parameters<typeof client.deliveries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deliveries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeliveriesIdKey(
  params: Parameters<typeof client.deliveries>[0],
  options: Parameters<ReturnType<typeof client.deliveries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deliveries', '/deliveries/{id}', params, keyArgs] as const
}

export function useGetDeliveriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deliveries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.deliveries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deliveries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deliveries>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.deliveries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeliveriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deliveries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchDeliveriesIdKey() {
  return ['deliveries', '/deliveries/{id}', 'PATCH'] as const
}

export function usePatchDeliveriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deliveries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDeliveriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.deliveries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.deliveries(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeliveriesIdCancellationKey() {
  return ['deliveries', '/deliveries/{id}/cancellation', 'POST'] as const
}

export function usePostDeliveriesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deliveries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeliveriesIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .deliveries(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDeliveriesIdDeliveryStatusKey() {
  return ['deliveries', '/deliveries/{id}/delivery_status', 'PUT'] as const
}

export function usePutDeliveriesIdDeliveryStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deliveries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveriesIdDeliveryStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['delivery_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.deliveries>['delivery_status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .deliveries(params)
          .delivery_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDeliveriesIdAcceptanceStatusKey() {
  return ['deliveries', '/deliveries/{id}/acceptance_status', 'PUT'] as const
}

export function usePutDeliveriesIdAcceptanceStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deliveries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDeliveriesIdAcceptanceStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deliveries>['acceptance_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.deliveries>['acceptance_status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.deliveries>['acceptance_status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .deliveries(params)
          .acceptance_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesKey(options: Parameters<typeof client.sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales', keyArgs] as const
}

export function useGetSales<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSalesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSales<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSalesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSalesKey() {
  return ['sales', '/sales', 'POST'] as const
}

export function usePostSales<
  TError = Exclude<Awaited<ReturnType<typeof client.sales.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sales.post>[0]
      options?: Parameters<typeof client.sales.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSalesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sales.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sales.post>[0]
        options?: Parameters<typeof client.sales.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sales.post>[0]
            options?: Parameters<typeof client.sales.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesIdKey(
  params: Parameters<typeof client.sales>[0],
  options: Parameters<ReturnType<typeof client.sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales', '/sales/{id}', params, keyArgs] as const
}

export function useGetSalesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.sales>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSalesIdKey() {
  return ['sales', '/sales/{id}', 'PATCH'] as const
}

export function usePatchSalesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSalesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSalesIdCancellationKey() {
  return ['sales', '/sales/{id}/cancellation', 'POST'] as const
}

export function usePostSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSalesIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales(params).cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSalesIdCollectionStatusKey() {
  return ['sales', '/sales/{id}/collection_status', 'PUT'] as const
}

export function usePutSalesIdCollectionStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSalesIdCollectionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales>['collection_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sales>['collection_status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sales(params)
          .collection_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPeriodicSalesKey(options: Parameters<typeof client.periodic_sales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales', keyArgs] as const
}

export function useGetPeriodicSales<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.periodic_sales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeriodicSales<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.periodic_sales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.periodic_sales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPeriodicSalesKey() {
  return ['periodic_sales', '/periodic_sales', 'POST'] as const
}

export function usePostPeriodicSales<
  TError = Exclude<Awaited<ReturnType<typeof client.periodic_sales.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.periodic_sales.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.periodic_sales.post>[0]
      options?: Parameters<typeof client.periodic_sales.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPeriodicSalesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.periodic_sales.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.periodic_sales.post>[0]
        options?: Parameters<typeof client.periodic_sales.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.periodic_sales.post>[0]
            options?: Parameters<typeof client.periodic_sales.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.periodic_sales.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPeriodicSalesIdKey(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}', params, keyArgs] as const
}

export function useGetPeriodicSalesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeriodicSalesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.periodic_sales>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPeriodicSalesIdKey() {
  return ['periodic_sales', '/periodic_sales/{id}', 'PATCH'] as const
}

export function usePatchPeriodicSalesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPeriodicSalesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.periodic_sales>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.periodic_sales(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPeriodicSalesIdSalesEntriesKey(
  params: Parameters<typeof client.periodic_sales>[0],
  options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['periodic_sales', '/periodic_sales/{id}/sales_entries', params, keyArgs] as const
}

export function useGetPeriodicSalesIdSalesEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesIdSalesEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales(params).sales_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeriodicSalesIdSalesEntries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeriodicSalesIdSalesEntriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['sales_entries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.periodic_sales(params).sales_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPeriodicSalesIdCancellationKey() {
  return ['periodic_sales', '/periodic_sales/{id}/cancellation', 'POST'] as const
}

export function usePostPeriodicSalesIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.periodic_sales>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPeriodicSalesIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.periodic_sales>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.periodic_sales>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.periodic_sales>['cancellation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .periodic_sales(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSalesSchedulesKey(options: Parameters<typeof client.sales_schedules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules', keyArgs] as const
}

export function useGetSalesSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.sales_schedules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sales_schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sales_schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSalesSchedulesIdKey(
  params: Parameters<typeof client.sales_schedules>[0],
  options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sales_schedules', '/sales_schedules/{id}', params, keyArgs] as const
}

export function useGetSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesSchedulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sales_schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSalesSchedulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sales_schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSalesSchedulesIdKey() {
  return ['sales_schedules', '/sales_schedules/{id}', 'DELETE'] as const
}

export function useDeleteSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSalesSchedulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.sales_schedules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales_schedules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSalesSchedulesIdKey() {
  return ['sales_schedules', '/sales_schedules/{id}', 'PATCH'] as const
}

export function usePatchSalesSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSalesSchedulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sales_schedules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sales_schedules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSalesSchedulesIdActualizationKey() {
  return ['sales_schedules', '/sales_schedules/{id}/actualization', 'POST'] as const
}

export function usePostSalesSchedulesIdActualization<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sales_schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSalesSchedulesIdActualizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sales_schedules>['actualization']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sales_schedules>['actualization']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sales_schedules>['actualization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sales_schedules(params)
          .actualization.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOtherCostsKey(options: Parameters<typeof client.other_costs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs', keyArgs] as const
}

export function useGetOtherCosts<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.other_costs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtherCostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.other_costs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtherCosts<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.other_costs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtherCostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.other_costs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.other_costs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOtherCostsKey() {
  return ['other_costs', '/other_costs', 'POST'] as const
}

export function usePostOtherCosts<
  TError = Exclude<Awaited<ReturnType<typeof client.other_costs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.other_costs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.other_costs.post>[0]
      options?: Parameters<typeof client.other_costs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOtherCostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.other_costs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.other_costs.post>[0]
        options?: Parameters<typeof client.other_costs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.other_costs.post>[0]
            options?: Parameters<typeof client.other_costs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.other_costs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOtherCostsIdKey(
  params: Parameters<typeof client.other_costs>[0],
  options: Parameters<ReturnType<typeof client.other_costs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['other_costs', '/other_costs/{id}', params, keyArgs] as const
}

export function useGetOtherCostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.other_costs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtherCostsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.other_costs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtherCostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.other_costs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtherCostsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.other_costs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOtherCostsIdKey() {
  return ['other_costs', '/other_costs/{id}', 'PATCH'] as const
}

export function usePatchOtherCostsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOtherCostsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.other_costs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.other_costs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOtherCostsIdRestorationKey() {
  return ['other_costs', '/other_costs/{id}/restoration', 'POST'] as const
}

export function usePostOtherCostsIdRestoration<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOtherCostsIdRestorationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['restoration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['restoration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .other_costs(params)
          .restoration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOtherCostsIdCancellationKey() {
  return ['other_costs', '/other_costs/{id}/cancellation', 'POST'] as const
}

export function usePostOtherCostsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.other_costs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOtherCostsIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.other_costs>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.other_costs>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .other_costs(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProcurementsKey(options: Parameters<typeof client.procurements.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements', keyArgs] as const
}

export function useGetProcurements<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.procurements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcurementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.procurements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProcurements<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.procurements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcurementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.procurements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.procurements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProcurementsKey() {
  return ['procurements', '/procurements', 'POST'] as const
}

export function usePostProcurements<
  TError = Exclude<Awaited<ReturnType<typeof client.procurements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.procurements.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.procurements.post>[0]
      options?: Parameters<typeof client.procurements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcurementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.procurements.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.procurements.post>[0]
        options?: Parameters<typeof client.procurements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.procurements.post>[0]
            options?: Parameters<typeof client.procurements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.procurements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProcurementsIdKey(
  params: Parameters<typeof client.procurements>[0],
  options: Parameters<ReturnType<typeof client.procurements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['procurements', '/procurements/{id}', params, keyArgs] as const
}

export function useGetProcurementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.procurements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcurementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.procurements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProcurementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.procurements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcurementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.procurements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchProcurementsIdKey() {
  return ['procurements', '/procurements/{id}', 'PATCH'] as const
}

export function usePatchProcurementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProcurementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.procurements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.procurements(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProcurementsIdCancellationKey() {
  return ['procurements', '/procurements/{id}/cancellation', 'POST'] as const
}

export function usePostProcurementsIdCancellation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProcurementsIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['cancellation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .procurements(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProcurementsIdPaymentStatusKey() {
  return ['procurements', '/procurements/{id}/payment_status', 'PUT'] as const
}

export function usePutProcurementsIdPaymentStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.procurements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProcurementsIdPaymentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.procurements>['payment_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.procurements>['payment_status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .procurements(params)
          .payment_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdvanceReceiptsKey(
  options: Parameters<typeof client.advance_receipts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts', keyArgs] as const
}

export function useGetAdvanceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.advance_receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvanceReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advance_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdvanceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.advance_receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvanceReceiptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.advance_receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advance_receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdvanceReceiptsKey() {
  return ['advance_receipts', '/advance_receipts', 'POST'] as const
}

export function usePostAdvanceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.advance_receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.advance_receipts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.advance_receipts.post>[0]
      options?: Parameters<typeof client.advance_receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvanceReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.advance_receipts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.advance_receipts.post>[0]
        options?: Parameters<typeof client.advance_receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.advance_receipts.post>[0]
            options?: Parameters<typeof client.advance_receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.advance_receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdvanceReceiptsIdKey(
  params: Parameters<typeof client.advance_receipts>[0],
  options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['advance_receipts', '/advance_receipts/{id}', params, keyArgs] as const
}

export function useGetAdvanceReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvanceReceiptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advance_receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdvanceReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.advance_receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdvanceReceiptsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.advance_receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAdvanceReceiptsIdKey() {
  return ['advance_receipts', '/advance_receipts/{id}', 'PATCH'] as const
}

export function usePatchAdvanceReceiptsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAdvanceReceiptsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.advance_receipts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.advance_receipts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdvanceReceiptsIdCancellationKey() {
  return ['advance_receipts', '/advance_receipts/{id}/cancellation', 'POST'] as const
}

export function usePostAdvanceReceiptsIdCancellation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvanceReceiptsIdCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['cancellation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.advance_receipts>['cancellation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['cancellation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .advance_receipts(params)
          .cancellation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdvanceReceiptsIdReductionKey() {
  return ['advance_receipts', '/advance_receipts/{id}/reduction', 'POST'] as const
}

export function usePostAdvanceReceiptsIdReduction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvanceReceiptsIdReductionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['reduction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[0]
        options?: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[0]
            options?: Parameters<ReturnType<typeof client.advance_receipts>['reduction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .advance_receipts(params)
          .reduction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdvanceReceiptsIdPeriodicReductionKey() {
  return ['advance_receipts', '/advance_receipts/{id}/periodic_reduction', 'POST'] as const
}

export function usePostAdvanceReceiptsIdPeriodicReduction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdvanceReceiptsIdPeriodicReductionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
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
              ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['periodic_reduction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .advance_receipts(params)
          .periodic_reduction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdvanceReceiptsIdCollectionStatusKey() {
  return ['advance_receipts', '/advance_receipts/{id}/collection_status', 'PUT'] as const
}

export function usePutAdvanceReceiptsIdCollectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.advance_receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['collection_status']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.advance_receipts>['collection_status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdvanceReceiptsIdCollectionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.advance_receipts>['collection_status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.advance_receipts>['collection_status']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.advance_receipts>['collection_status']['put']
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
              ReturnType<typeof client.advance_receipts>['collection_status']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.advance_receipts>['collection_status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .advance_receipts(params)
          .collection_status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
