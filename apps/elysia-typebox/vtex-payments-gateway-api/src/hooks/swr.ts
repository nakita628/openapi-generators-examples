import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiPubTransactionsTransactionIdPaymentsKey() {
  return ['api', '/api/pub/transactions/{transactionId}/payments', 'POST'] as const
}

export function usePostApiPubTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pub.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPubTransactionsTransactionIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pub.transactions>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.pub.transactions>['payments']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.pub.transactions>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pub
          .transactions(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtAffiliationsKey() {
  return ['api', '/api/pvt/affiliations'] as const
}

export function useGetApiPvtAffiliations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.affiliations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPvtAffiliationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.affiliations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtAffiliations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.affiliations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPvtAffiliationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.affiliations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPvtAffiliationsKey() {
  return ['api', '/api/pvt/affiliations', 'POST'] as const
}

export function usePostApiPvtAffiliations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pvt.affiliations.post>[0]
      options: Parameters<typeof client.api.pvt.affiliations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtAffiliationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.pvt.affiliations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pvt.affiliations.post>[0]
        options: Parameters<typeof client.api.pvt.affiliations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pvt.affiliations.post>[0]
            options: Parameters<typeof client.api.pvt.affiliations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.affiliations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtAffiliationsAffiliationIdKey(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
) {
  return ['api', '/api/pvt/affiliations/{affiliationId}', params] as const
}

export function useGetApiPvtAffiliationsAffiliationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtAffiliationsAffiliationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.affiliations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtAffiliationsAffiliationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtAffiliationsAffiliationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.affiliations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPvtAffiliationsAffiliationIdKey() {
  return ['api', '/api/pvt/affiliations/{affiliationId}', 'PUT'] as const
}

export function usePutApiPvtAffiliationsAffiliationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.affiliations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPvtAffiliationsAffiliationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.affiliations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.affiliations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.affiliations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtInstallmentsKey(
  options: Parameters<typeof client.api.pvt.installments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pvt/installments', keyArgs] as const
}

export function useGetApiPvtInstallments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.installments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.installments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.installments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtInstallmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.pvt.installments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.installments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtInstallments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.installments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.installments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.installments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtInstallmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.pvt.installments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.installments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPvtMerchantsPaymentSystemsKey() {
  return ['api', '/api/pvt/merchants/payment-systems'] as const
}

export function useGetApiPvtMerchantsPaymentSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtMerchantsPaymentSystemsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.merchants['payment-systems'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtMerchantsPaymentSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.pvt.merchants)['payment-systems']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtMerchantsPaymentSystemsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.pvt.merchants)['payment-systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.merchants['payment-systems'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPvtRulesKey() {
  return ['api', '/api/pvt/rules'] as const
}

export function useGetApiPvtRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPvtRulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.pvt.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPvtRulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.pvt.rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPvtRulesKey() {
  return ['api', '/api/pvt/rules', 'POST'] as const
}

export function usePostApiPvtRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.rules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.rules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pvt.rules.post>[0]
      options: Parameters<typeof client.api.pvt.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.pvt.rules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pvt.rules.post>[0]
        options: Parameters<typeof client.api.pvt.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pvt.rules.post>[0]
            options: Parameters<typeof client.api.pvt.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtRulesRuleIdKey(params: Parameters<typeof client.api.pvt.rules>[0]) {
  return ['api', '/api/pvt/rules/{ruleId}', params] as const
}

export function useGetApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPvtRulesRuleIdKey() {
  return ['api', '/api/pvt/rules/{ruleId}', 'PUT'] as const
}

export function usePutApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPvtRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.rules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.rules(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPvtRulesRuleIdKey() {
  return ['api', '/api/pvt/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteApiPvtRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPvtRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.pvt.rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.rules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPvtTransactionsKey() {
  return ['api', '/api/pvt/transactions', 'POST'] as const
}

export function usePostApiPvtTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.pvt.transactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.pvt.transactions.post>[0]
      options: Parameters<typeof client.api.pvt.transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.pvt.transactions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.pvt.transactions.post>[0]
        options: Parameters<typeof client.api.pvt.transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.pvt.transactions.post>[0]
            options: Parameters<typeof client.api.pvt.transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt.transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtTransactionsTransactionIdKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
) {
  return ['api', '/api/pvt/transactions/{transactionId}', params] as const
}

export function useGetApiPvtTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdAdditionalDataKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/additional-data', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdAdditionalData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdAdditionalDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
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
              ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['additional-data']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          ['additional-data'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdAuthorizationRequestKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/authorization-request', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdAuthorizationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdAuthorizationRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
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
              ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['authorization-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          ['authorization-request'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdCancellationRequestKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/cancellation-request', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdCancellationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdCancellationRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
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
              ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['cancellation-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          ['cancellation-request'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdPaymentsKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/payments', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtTransactionsTransactionIdPaymentsPaymentIdKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  params2: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
) {
  return [
    'api',
    '/api/pvt/transactions/{transactionId}/payments/{paymentId}',
    params,
    params2,
  ] as const
}

export function useGetApiPvtTransactionsTransactionIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  params2: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdPaymentsPaymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          .payments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtTransactionsTransactionIdPaymentsPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  params2: Parameters<ReturnType<typeof client.api.pvt.transactions>['payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdPaymentsPaymentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.pvt.transactions>['payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          .payments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdRefundingRequestKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/refunding-request', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdRefundingRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdRefundingRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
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
              ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['refunding-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          ['refunding-request'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPvtTransactionsTransactionIdSettlementRequestKey() {
  return ['api', '/api/pvt/transactions/{transactionId}/settlement-request', 'POST'] as const
}

export function usePostApiPvtTransactionsTransactionIdSettlementRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPvtTransactionsTransactionIdSettlementRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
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
              ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.pvt.transactions>['settlement-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          ['settlement-request'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPvtTransactionsTransactionIdSettlementsKey(
  params: Parameters<typeof client.api.pvt.transactions>[0],
) {
  return ['api', '/api/pvt/transactions/{transactionId}/settlements', params] as const
}

export function useGetApiPvtTransactionsTransactionIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdSettlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPvtTransactionsTransactionIdSettlements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.pvt.transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPvtTransactionsTransactionIdSettlementsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.pvt.transactions>['settlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.pvt
          .transactions(params)
          .settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
