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

export function getBalanceOverviewKey() {
  return ['balanceOverview'] as const
}

export function getBalanceTransfersKey() {
  return ['balanceTransfers'] as const
}

export function getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.companies>[0]>,
  options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceOverview',
    '/balanceOverview/companies/{companyAccountCode}/balances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.companies>[0]>,
  options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balanceOverview
        .companies(toValue(params))
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceOverviewCompaniesCompanyAccountCodeBalances<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.balanceOverview.companies>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceOverviewCompaniesCompanyAccountCodeBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balanceOverview
          .companies(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'balanceOverview',
    '/balanceOverview/merchants/{merchantAccountCode}/balances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.balanceOverview
        .merchants(toValue(params))
        .balances.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBalanceOverviewMerchantsMerchantAccountCodeBalances<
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
  params: MaybeRefOrGetter<Parameters<typeof client.balanceOverview.merchants>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.balanceOverview.merchants>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBalanceOverviewMerchantsMerchantAccountCodeBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.balanceOverview
          .merchants(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostBalanceTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.balanceTransfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBalanceTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
