import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBalanceOverviewKey() {
  return ['balanceOverview'] as const
}

export function getBalanceTransfersKey() {
  return ['balanceTransfers'] as const
}

export function getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey(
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

export function getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.companies>[0],
  options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey>
  >({
    queryKey: getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balanceOverview
        .companies(params)
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceOverviewCompaniesCompanyAccountCodeBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceOverview.companies>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey(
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

export function getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.balanceOverview.merchants>[0],
  options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey>
  >({
    queryKey: getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balanceOverview
        .merchants(params)
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBalanceOverviewMerchantsMerchantAccountCodeBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.balanceOverview.merchants>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBalanceTransfersMutationKey() {
  return ['balanceTransfers', '/balanceTransfers', 'POST'] as const
}

export function getPostBalanceTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.balanceTransfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.balanceTransfers.post>[0]
      options?: Parameters<typeof client.balanceTransfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBalanceTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.balanceTransfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBalanceTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.balanceTransfers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.balanceTransfers.post>[0]
            options?: Parameters<typeof client.balanceTransfers.post>[1]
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
    const mutationDefaults = getPostBalanceTransfersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
