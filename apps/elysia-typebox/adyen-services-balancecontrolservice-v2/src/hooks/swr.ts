import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBalanceOverviewKey() {
  return ['balanceOverview'] as const
}

export function getBalanceTransfersKey() {
  return ['balanceTransfers'] as const
}

export function getGetBalanceOverviewCompaniesCompanyAccountCodeBalancesKey(
  params: Parameters<typeof client.balanceOverview.companies>[0],
  options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceOverview',
    '/balanceOverview/companies/{companyAccountCode}/balances',
    params,
    keyArgs,
  ] as const
}

export function useGetBalanceOverviewCompaniesCompanyAccountCodeBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceOverviewCompaniesCompanyAccountCodeBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceOverview
          .companies(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceOverviewCompaniesCompanyAccountCodeBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceOverviewCompaniesCompanyAccountCodeBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceOverview
          .companies(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBalanceOverviewMerchantsMerchantAccountCodeBalancesKey(
  params: Parameters<typeof client.balanceOverview.merchants>[0],
  options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceOverview',
    '/balanceOverview/merchants/{merchantAccountCode}/balances',
    params,
    keyArgs,
  ] as const
}

export function useGetBalanceOverviewMerchantsMerchantAccountCodeBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceOverviewMerchantsMerchantAccountCodeBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceOverview
          .merchants(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBalanceOverviewMerchantsMerchantAccountCodeBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBalanceOverviewMerchantsMerchantAccountCodeBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.balanceOverview
          .merchants(params)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBalanceTransfersKey() {
  return ['balanceTransfers', '/balanceTransfers', 'POST'] as const
}

export function usePostBalanceTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceTransfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.balanceTransfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.balanceTransfers.post>[0]
      options?: Parameters<typeof client.balanceTransfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBalanceTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.balanceTransfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.balanceTransfers.post>[0]
        options?: Parameters<typeof client.balanceTransfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.balanceTransfers.post>[0]
            options?: Parameters<typeof client.balanceTransfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.balanceTransfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
