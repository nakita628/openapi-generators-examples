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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV1betaAccountsAccountIdFundingWalletQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
) {
  return ['v1beta', '/v1beta/accounts/{account_id}/funding_wallet', toValue(params)] as const
}

export function getV1betaAccountsAccountIdFundingWalletQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1betaAccountsAccountIdFundingWalletQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountsAccountIdFundingWallet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountsAccountIdFundingWalletQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaAccountsAccountIdFundingWalletQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta
          .accounts(toValue(params))
          .funding_wallet.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaAccountsAccountIdFundingWalletMutationKey() {
  return ['v1beta', '/v1beta/accounts/{account_id}/funding_wallet', 'POST'] as const
}

export function getPostV1betaAccountsAccountIdFundingWalletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsAccountIdFundingWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsAccountIdFundingWallet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['post']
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
  const mutationDefaults = getPostV1betaAccountsAccountIdFundingWalletMutationOptions<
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

export function getV1betaAccountsAccountIdFundingWalletFundingDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta.accounts>['funding_wallet']['funding_details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1beta',
    '/v1beta/accounts/{account_id}/funding_wallet/funding_details',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1betaAccountsAccountIdFundingWalletFundingDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta.accounts>['funding_wallet']['funding_details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1betaAccountsAccountIdFundingWalletFundingDetailsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.funding_details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountsAccountIdFundingWalletFundingDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['funding_details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['funding_details']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1beta.accounts
                >['funding_wallet']['funding_details']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1beta.accounts
                >['funding_wallet']['funding_details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountsAccountIdFundingWalletFundingDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta.accounts>['funding_wallet']['funding_details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1betaAccountsAccountIdFundingWalletFundingDetailsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta
          .accounts(toValue(params))
          .funding_wallet.funding_details.get({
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

export function getV1betaAccountsAccountIdFundingWalletRecipientBankQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
) {
  return [
    'v1beta',
    '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
    toValue(params),
  ] as const
}

export function getV1betaAccountsAccountIdFundingWalletRecipientBankQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1betaAccountsAccountIdFundingWalletRecipientBankQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.recipient_bank.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountsAccountIdFundingWalletRecipientBank<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountsAccountIdFundingWalletRecipientBankQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1betaAccountsAccountIdFundingWalletRecipientBankQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta
          .accounts(toValue(params))
          .funding_wallet.recipient_bank.get({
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

export function getPostV1betaAccountsAccountIdFundingWalletRecipientBankMutationKey() {
  return ['v1beta', '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank', 'POST'] as const
}

export function getPostV1betaAccountsAccountIdFundingWalletRecipientBankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsAccountIdFundingWalletRecipientBankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.recipient_bank.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsAccountIdFundingWalletRecipientBank<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1beta.accounts
                >['funding_wallet']['recipient_bank']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['post']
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
  const mutationDefaults = getPostV1betaAccountsAccountIdFundingWalletRecipientBankMutationOptions<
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

export function getDeleteV1betaAccountsAccountIdFundingWalletRecipientBankMutationKey() {
  return [
    'v1beta',
    '/v1beta/accounts/{account_id}/funding_wallet/recipient_bank',
    'DELETE',
  ] as const
}

export function getDeleteV1betaAccountsAccountIdFundingWalletRecipientBankMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaAccountsAccountIdFundingWalletRecipientBankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.recipient_bank.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1betaAccountsAccountIdFundingWalletRecipientBank<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['recipient_bank']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1beta.accounts
                >['funding_wallet']['recipient_bank']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.v1beta.accounts
              >['funding_wallet']['recipient_bank']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1beta.accounts
              >['funding_wallet']['recipient_bank']['delete']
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
    getDeleteV1betaAccountsAccountIdFundingWalletRecipientBankMutationOptions<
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

export function getV1betaAccountsAccountIdFundingWalletTransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
) {
  return [
    'v1beta',
    '/v1beta/accounts/{account_id}/funding_wallet/transfers',
    toValue(params),
  ] as const
}

export function getV1betaAccountsAccountIdFundingWalletTransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1betaAccountsAccountIdFundingWalletTransfersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountsAccountIdFundingWalletTransfers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountsAccountIdFundingWalletTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1betaAccountsAccountIdFundingWalletTransfersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta
          .accounts(toValue(params))
          .funding_wallet.transfers.get({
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

export function getV1betaAccountsAccountIdFundingWalletTransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>[0]
  >,
) {
  return [
    'v1beta',
    '/v1beta/accounts/{account_id}/funding_wallet/transfers/{transfer_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1betaAccountsAccountIdFundingWalletTransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1betaAccountsAccountIdFundingWalletTransfersTransferIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.transfers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1betaAccountsAccountIdFundingWalletTransfersTransferId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1betaAccountsAccountIdFundingWalletTransfersTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['transfers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1betaAccountsAccountIdFundingWalletTransfersTransferIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta
          .accounts(toValue(params))
          .funding_wallet.transfers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1betaAccountsAccountIdFundingWalletWithdrawalMutationKey() {
  return ['v1beta', '/v1beta/accounts/{account_id}/funding_wallet/withdrawal', 'POST'] as const
}

export function getPostV1betaAccountsAccountIdFundingWalletWithdrawalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsAccountIdFundingWalletWithdrawalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta
        .accounts(toValue(params))
        .funding_wallet.withdrawal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsAccountIdFundingWalletWithdrawal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta.accounts>['funding_wallet']['withdrawal']['post']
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
  const mutationDefaults = getPostV1betaAccountsAccountIdFundingWalletWithdrawalMutationOptions<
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

export function getPostV1betaAccountsFundingWalletMutationKey() {
  return ['v1beta', '/v1beta/accounts/funding_wallet', 'POST'] as const
}

export function getPostV1betaAccountsFundingWalletMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta.accounts.funding_wallet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta.accounts.funding_wallet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.accounts.funding_wallet.post>[0]
      options?: Parameters<typeof client.v1beta.accounts.funding_wallet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsFundingWalletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.accounts.funding_wallet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsFundingWallet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta.accounts.funding_wallet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.accounts.funding_wallet.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1beta.accounts.funding_wallet.post>[0]
            options?: Parameters<typeof client.v1beta.accounts.funding_wallet.post>[1]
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
  const mutationDefaults = getPostV1betaAccountsFundingWalletMutationOptions<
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

export function getPostV1betaDemoBankingFundingMutationKey() {
  return ['v1beta', '/v1beta/demo/banking/funding', 'POST'] as const
}

export function getPostV1betaDemoBankingFundingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta.demo.banking.funding.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta.demo.banking.funding.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.demo.banking.funding.post>[0]
      options?: Parameters<typeof client.v1beta.demo.banking.funding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaDemoBankingFundingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.demo.banking.funding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaDemoBankingFunding<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta.demo.banking.funding.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta.demo.banking.funding.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1beta.demo.banking.funding.post>[0]
            options?: Parameters<typeof client.v1beta.demo.banking.funding.post>[1]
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
  const mutationDefaults = getPostV1betaDemoBankingFundingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1AcatsQueryKey(options?: Parameters<typeof client.v1beta1.acats.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/acats', keyArgs] as const
}

export function getV1beta1AcatsQueryOptions(
  options?: Parameters<typeof client.v1beta1.acats.get>[0],
) {
  return {
    queryKey: getV1beta1AcatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.acats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Acats<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.acats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.acats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.acats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta1.acats.get>>, { error: null }>['data'],
          ReturnType<typeof getV1beta1AcatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.acats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1AcatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.acats.get({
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

export function getV1beta1AcatsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.acats>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/acats/{account_id}', toValue(params), keyArgs] as const
}

export function getV1beta1AcatsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.acats>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AcatsAccountIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .acats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AcatsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AcatsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.acats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AcatsAccountIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .acats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta1AcatsAccountIdMutationKey() {
  return ['v1beta1', '/v1beta1/acats/{account_id}', 'POST'] as const
}

export function getPostV1beta1AcatsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1.acats>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1.acats>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AcatsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.acats(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AcatsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.acats>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1.acats>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1.acats>['post']>[1]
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
  const mutationDefaults = getPostV1beta1AcatsAccountIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1AcatsAccountIdAcatsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
) {
  return [
    'v1beta1',
    '/v1beta1/acats/{account_id}/{acats_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1beta1AcatsAccountIdAcatsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AcatsAccountIdAcatsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .acats(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AcatsAccountIdAcatsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AcatsAccountIdAcatsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1beta1.acats>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AcatsAccountIdAcatsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .acats(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1AcatsAccountIdAcatsIdAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
) {
  return [
    'v1beta1',
    '/v1beta1/acats/{account_id}/{acats_id}/assets',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1beta1AcatsAccountIdAcatsIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AcatsAccountIdAcatsIdAssetsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .acats(toValue(params))(toValue(params2))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AcatsAccountIdAcatsIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.acats>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1.acats>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AcatsAccountIdAcatsIdAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1beta1.acats>>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AcatsAccountIdAcatsIdAssetsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .acats(toValue(params))(toValue(params2))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1AcatsContrabrokersQueryKey() {
  return ['v1beta1', '/v1beta1/acats/contrabrokers'] as const
}

export function getV1beta1AcatsContrabrokersQueryOptions(
  options?: Parameters<typeof client.v1beta1.acats.contrabrokers.get>[0],
) {
  return {
    queryKey: getV1beta1AcatsContrabrokersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.acats.contrabrokers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AcatsContrabrokers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta1.acats.contrabrokers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1beta1.acats.contrabrokers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.acats.contrabrokers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.acats.contrabrokers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AcatsContrabrokersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.acats.contrabrokers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1AcatsContrabrokersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.acats.contrabrokers.get({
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

export function getV1beta1LogosSymbolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/logos/{symbol}', toValue(params), keyArgs] as const
}

export function getV1beta1LogosSymbolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1LogosSymbolQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .logos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1LogosSymbol<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.logos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.logos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1LogosSymbolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.logos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1LogosSymbolQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .logos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsQueryKey(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts', keyArgs] as const
}

export function getV1AccountsQueryOptions(options?: Parameters<typeof client.v1.accounts.get>[0]) {
  return {
    queryKey: getV1AccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Accounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.get({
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

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.accounts.post>[0]
      options?: Parameters<typeof client.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.accounts.post>[0]
            options?: Parameters<typeof client.v1.accounts.post>[1]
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
  const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_id}', toValue(params)] as const
}

export function getV1AccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AccountsAccountIdMutationKey() {
  return ['v1', '/v1/accounts/{account_id}', 'PATCH'] as const
}

export function getPatchV1AccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['patch']>[1]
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
  const mutationDefaults = getPatchV1AccountsAccountIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdAchRelationshipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account_id}/ach_relationships', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdAchRelationshipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdAchRelationshipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .ach_relationships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdAchRelationships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdAchRelationshipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdAchRelationshipsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .ach_relationships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdAchRelationshipsMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/ach_relationships', 'POST'] as const
}

export function getPostV1AccountsAccountIdAchRelationshipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdAchRelationshipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .ach_relationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdAchRelationships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['ach_relationships']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdAchRelationshipsMutationOptions<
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

export function getDeleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdMutationKey() {
  return [
    'v1',
    '/v1/accounts/{account_id}/ach_relationships/{ach_relationship_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .ach_relationships(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdAchRelationshipsAchRelationshipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['ach_relationships']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['ach_relationships']>['delete']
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
    getDeleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdMutationOptions<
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

export function getPostV1AccountsAccountIdActionsCloseMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/actions/close', 'POST'] as const
}

export function getPostV1AccountsAccountIdActionsCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdActionsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .actions.close.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdActionsClose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.accounts>['actions']['close']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['actions']['close']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdActionsCloseMutationOptions<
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

export function getV1AccountsAccountIdCipQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_id}/cip', toValue(params)] as const
}

export function getV1AccountsAccountIdCipQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['cip']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdCipQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .cip.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdCip<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdCipQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['cip']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdCipQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .cip.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdCipMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/cip', 'POST'] as const
}

export function getPostV1AccountsAccountIdCipMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['cip']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['cip']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdCipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).cip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdCip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['cip']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['cip']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['cip']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdCipMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account_id}/documents', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['documents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdDocumentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdDocumentsDocumentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['documents']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{account_id}/documents/{document_id}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdDocumentsDocumentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdDocumentsDocumentIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .documents(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdDocumentsDocumentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.accounts>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdDocumentsDocumentIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .documents(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdDocumentsUploadMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/documents/upload', 'POST'] as const
}

export function getPostV1AccountsAccountIdDocumentsUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdDocumentsUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .documents.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdDocumentsUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['documents']['upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['documents']['upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['documents']['upload']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdDocumentsUploadMutationOptions<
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

export function getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>[0]
  >,
) {
  return [
    'v1',
    '/v1/accounts/{account_id}/documents/w8ben/{document_id}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .documents.w8ben(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdDocumentsW8benDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>['download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.accounts>['documents']['w8ben']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.accounts>['documents']['w8ben']
                >['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.accounts>['documents']['w8ben']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .documents.w8ben(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AccountsAccountIdOnfidoSdkMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/onfido/sdk', 'PATCH'] as const
}

export function getPatchV1AccountsAccountIdOnfidoSdkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AccountsAccountIdOnfidoSdkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .onfido.sdk.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AccountsAccountIdOnfidoSdk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['patch']>[1]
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
  const mutationDefaults = getPatchV1AccountsAccountIdOnfidoSdkMutationOptions<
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

export function getV1AccountsAccountIdOnfidoSdkTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account_id}/onfido/sdk/tokens', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdOnfidoSdkTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdOnfidoSdkTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .onfido.sdk.tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdOnfidoSdkTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdOnfidoSdkTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['onfido']['sdk']['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdOnfidoSdkTokensQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .onfido.sdk.tokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdOptionsApprovalMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/options/approval', 'POST'] as const
}

export function getPostV1AccountsAccountIdOptionsApprovalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdOptionsApprovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .options.approval.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdOptionsApproval<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['options']['approval']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['options']['approval']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['options']['approval']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdOptionsApprovalMutationOptions<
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

export function getV1AccountsAccountIdRecipientBanksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account_id}/recipient_banks', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdRecipientBanksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdRecipientBanksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .recipient_banks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdRecipientBanks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdRecipientBanksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdRecipientBanksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .recipient_banks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdRecipientBanksMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/recipient_banks', 'POST'] as const
}

export function getPostV1AccountsAccountIdRecipientBanksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdRecipientBanksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .recipient_banks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdRecipientBanks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['recipient_banks']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdRecipientBanksMutationOptions<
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

export function getDeleteV1AccountsAccountIdRecipientBanksBankIdMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/recipient_banks/{bank_id}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdRecipientBanksBankIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdRecipientBanksBankIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .recipient_banks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdRecipientBanksBankId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['recipient_banks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['recipient_banks']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdRecipientBanksBankIdMutationOptions<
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

export function getPostV1AccountsAccountIdTokenizationCallbackMintMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/tokenization/callback/mint', 'POST'] as const
}

export function getPostV1AccountsAccountIdTokenizationCallbackMintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdTokenizationCallbackMintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization.callback.mint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdTokenizationCallbackMint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['callback']['mint']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdTokenizationCallbackMintMutationOptions<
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

export function getPostV1AccountsAccountIdTokenizationCallbackRedeemMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/tokenization/callback/redeem', 'POST'] as const
}

export function getPostV1AccountsAccountIdTokenizationCallbackRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdTokenizationCallbackRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization.callback.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdTokenizationCallbackRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['callback']['redeem']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdTokenizationCallbackRedeemMutationOptions<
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

export function getPostV1AccountsAccountIdTokenizationMintMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/tokenization/mint', 'POST'] as const
}

export function getPostV1AccountsAccountIdTokenizationMintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdTokenizationMintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization.mint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdTokenizationMint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['tokenization']['mint']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdTokenizationMintMutationOptions<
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

export function getV1AccountsAccountIdTokenizationRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/accounts/{account_id}/tokenization/requests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AccountsAccountIdTokenizationRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdTokenizationRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization.requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTokenizationRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTokenizationRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.accounts>['tokenization']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdTokenizationRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .tokenization.requests.get({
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

export function getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>[0]
  >,
) {
  return [
    'v1',
    '/v1/accounts/{account_id}/tokenization/requests/{tokenization_request_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization.requests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTokenizationRequestsTokenizationRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.accounts>['tokenization']['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .tokenization.requests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTokenizationRequestsByClientRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_client_request_id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/accounts/{account_id}/tokenization/requests:by_client_request_id',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AccountsAccountIdTokenizationRequestsByClientRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_client_request_id']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdTokenizationRequestsByClientRequestIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization['requests:by_client_request_id'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTokenizationRequestsByClientRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.accounts
        >['tokenization']['requests:by_client_request_id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.accounts
        >['tokenization']['requests:by_client_request_id']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.accounts
                >['tokenization']['requests:by_client_request_id']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.accounts
                >['tokenization']['requests:by_client_request_id']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTokenizationRequestsByClientRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_client_request_id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdTokenizationRequestsByClientRequestIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .tokenization['requests:by_client_request_id'].get({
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

export function getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_issuer_request_id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/accounts/{account_id}/tokenization/requests:by_issuer_request_id',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_issuer_request_id']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .tokenization['requests:by_issuer_request_id'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTokenizationRequestsByIssuerRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.accounts
        >['tokenization']['requests:by_issuer_request_id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.accounts
        >['tokenization']['requests:by_issuer_request_id']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.accounts
                >['tokenization']['requests:by_issuer_request_id']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.accounts
                >['tokenization']['requests:by_issuer_request_id']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.accounts>['tokenization']['requests:by_issuer_request_id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .tokenization['requests:by_issuer_request_id'].get({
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

export function getV1AccountsAccountIdTransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{account_id}/transfers', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdTransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdTransfersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdTransfersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .transfers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdTransfersMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/transfers', 'POST'] as const
}

export function getPostV1AccountsAccountIdTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['transfers']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdTransfersMutationOptions<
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

export function getDeleteV1AccountsAccountIdTransfersTransferIdMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/transfers/{transfer_id}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdTransfersTransferIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['transfers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdTransfersTransferIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .transfers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdTransfersTransferId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['transfers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['transfers']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdTransfersTransferIdMutationOptions<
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

export function getV1AccountsAccountIdWalletsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_id}/wallets', toValue(params)] as const
}

export function getV1AccountsAccountIdWalletsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdWalletsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdWallets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdWalletsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdWalletsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .wallets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdWalletsTransfersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_id}/wallets/transfers', toValue(params)] as const
}

export function getV1AccountsAccountIdWalletsTransfersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdWalletsTransfersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdWalletsTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdWalletsTransfersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdWalletsTransfersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .wallets.transfers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdWalletsTransfersMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/wallets/transfers', 'POST'] as const
}

export function getPostV1AccountsAccountIdWalletsTransfersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdWalletsTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdWalletsTransfers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['wallets']['transfers']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdWalletsTransfersMutationOptions<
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

export function getV1AccountsAccountIdWalletsTransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>[0]
  >,
) {
  return [
    'v1',
    '/v1/accounts/{account_id}/wallets/transfers/{transfer_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdWalletsTransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdWalletsTransfersTransferIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.transfers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdWalletsTransfersTransferId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdWalletsTransfersTransferIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['transfers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdWalletsTransfersTransferIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .wallets.transfers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdWalletsWhitelistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{account_id}/wallets/whitelists', toValue(params)] as const
}

export function getV1AccountsAccountIdWalletsWhitelistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdWalletsWhitelistsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.whitelists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdWalletsWhitelists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdWalletsWhitelistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdWalletsWhitelistsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .wallets.whitelists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdWalletsWhitelistsMutationKey() {
  return ['v1', '/v1/accounts/{account_id}/wallets/whitelists', 'POST'] as const
}

export function getPostV1AccountsAccountIdWalletsWhitelistsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdWalletsWhitelistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.whitelists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdWalletsWhitelists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.accounts>['wallets']['whitelists']['post']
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
  const mutationDefaults = getPostV1AccountsAccountIdWalletsWhitelistsMutationOptions<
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

export function getDeleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdMutationKey() {
  return [
    'v1',
    '/v1/accounts/{account_id}/wallets/whitelists/{whitelisted_address_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.whitelists(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>['delete']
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
    getDeleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdMutationOptions<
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

export function getPatchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationKey() {
  return [
    'v1',
    '/v1/accounts/{account_id}/wallets/whitelists/{whitelisted_address_id}/travel-rule-info',
    'PATCH',
  ] as const
}

export function getPatchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
        >['travel-rule-info']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
          >['travel-rule-info']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
        >['travel-rule-info']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
        >['travel-rule-info']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .wallets.whitelists(toValue(params2))
        ['travel-rule-info'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
        >['travel-rule-info']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.accounts>['wallets']['whitelists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
                >['travel-rule-info']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
              >['travel-rule-info']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.accounts>['wallets']['whitelists']
              >['travel-rule-info']['patch']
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
    getPatchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoMutationOptions<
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

export function getV1AccountsActivitiesQueryKey(
  options?: Parameters<typeof client.v1.accounts.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/activities', keyArgs] as const
}

export function getV1AccountsActivitiesQueryOptions(
  options?: Parameters<typeof client.v1.accounts.activities.get>[0],
) {
  return {
    queryKey: getV1AccountsActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accounts.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.activities.get({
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

export function getV1AccountsActivitiesActivityTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/activities/{activity_type}', toValue(params), keyArgs] as const
}

export function getV1AccountsActivitiesActivityTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts.activities>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsActivitiesActivityTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts
        .activities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsActivitiesActivityType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts.activities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts.activities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts.activities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsActivitiesActivityTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsActivitiesActivityTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts
          .activities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsIraExcessContributionsQueryKey() {
  return ['v1', '/v1/accounts/ira_excess_contributions'] as const
}

export function getV1AccountsIraExcessContributionsQueryOptions(
  options?: Parameters<typeof client.v1.accounts.ira_excess_contributions.get>[0],
) {
  return {
    queryKey: getV1AccountsIraExcessContributionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.ira_excess_contributions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsIraExcessContributions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accounts.ira_excess_contributions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.accounts.ira_excess_contributions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.ira_excess_contributions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.ira_excess_contributions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsIraExcessContributionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.ira_excess_contributions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsIraExcessContributionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.ira_excess_contributions.get({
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

export function getV1AccountsOptionsApprovalsQueryKey(
  options?: Parameters<typeof client.v1.accounts.options.approvals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/options/approvals', keyArgs] as const
}

export function getV1AccountsOptionsApprovalsQueryOptions(
  options?: Parameters<typeof client.v1.accounts.options.approvals.get>[0],
) {
  return {
    queryKey: getV1AccountsOptionsApprovalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.options.approvals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsOptionsApprovals<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accounts.options.approvals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.accounts.options.approvals.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.options.approvals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.options.approvals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsOptionsApprovalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.options.approvals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsOptionsApprovalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.options.approvals.get({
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

export function getV1AccountsPositionsQueryKey(
  options?: Parameters<typeof client.v1.accounts.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/positions', keyArgs] as const
}

export function getV1AccountsPositionsQueryOptions(
  options?: Parameters<typeof client.v1.accounts.positions.get>[0],
) {
  return {
    queryKey: getV1AccountsPositionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.accounts.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.accounts.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.positions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.positions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.accounts.positions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.accounts.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AccountsPositionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.accounts.positions.get({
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

export function getPostV1AgreementsMutationKey() {
  return ['v1', '/v1/agreements', 'POST'] as const
}

export function getPostV1AgreementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agreements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agreements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.agreements.post>[0]
      options?: Parameters<typeof client.v1.agreements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgreementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agreements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Agreements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agreements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.agreements.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.agreements.post>[0]
            options?: Parameters<typeof client.v1.agreements.post>[1]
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
  const mutationDefaults = getPostV1AgreementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssetsQueryKey(options?: Parameters<typeof client.v1.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets', keyArgs] as const
}

export function getV1AssetsQueryOptions(options?: Parameters<typeof client.v1.assets.get>[0]) {
  return {
    queryKey: getV1AssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Assets<
  TData = Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assets.get({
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

export function getV1AssetsSymbolOrAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
) {
  return ['v1', '/v1/assets/{symbol_or_asset_id}', toValue(params)] as const
}

export function getV1AssetsSymbolOrAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AssetsSymbolOrAssetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssetsSymbolOrAssetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetsSymbolOrAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AssetsSymbolOrAssetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AssetsEntryRequirementsQueryKey(
  options: Parameters<(typeof client.v1.assets)['entry-requirements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets/entry-requirements', keyArgs] as const
}

export function getV1AssetsEntryRequirementsQueryOptions(
  options: Parameters<(typeof client.v1.assets)['entry-requirements']['get']>[0],
) {
  return {
    queryKey: getV1AssetsEntryRequirementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assets['entry-requirements'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssetsEntryRequirements<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.assets)['entry-requirements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.assets)['entry-requirements']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.assets)['entry-requirements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.assets)['entry-requirements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetsEntryRequirementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.assets)['entry-requirements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AssetsEntryRequirementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assets['entry-requirements'].get({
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

export function getV1AssetsFixedIncomeUsCorporatesQueryKey(
  options?: Parameters<typeof client.v1.assets.fixed_income.us_corporates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets/fixed_income/us_corporates', keyArgs] as const
}

export function getV1AssetsFixedIncomeUsCorporatesQueryOptions(
  options?: Parameters<typeof client.v1.assets.fixed_income.us_corporates.get>[0],
) {
  return {
    queryKey: getV1AssetsFixedIncomeUsCorporatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assets.fixed_income.us_corporates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssetsFixedIncomeUsCorporates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_corporates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_corporates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_corporates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_corporates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetsFixedIncomeUsCorporatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.assets.fixed_income.us_corporates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AssetsFixedIncomeUsCorporatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assets.fixed_income.us_corporates.get({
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

export function getV1AssetsFixedIncomeUsTreasuriesQueryKey(
  options?: Parameters<typeof client.v1.assets.fixed_income.us_treasuries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assets/fixed_income/us_treasuries', keyArgs] as const
}

export function getV1AssetsFixedIncomeUsTreasuriesQueryOptions(
  options?: Parameters<typeof client.v1.assets.fixed_income.us_treasuries.get>[0],
) {
  return {
    queryKey: getV1AssetsFixedIncomeUsTreasuriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assets.fixed_income.us_treasuries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssetsFixedIncomeUsTreasuries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_treasuries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_treasuries.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_treasuries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.assets.fixed_income.us_treasuries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssetsFixedIncomeUsTreasuriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.assets.fixed_income.us_treasuries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AssetsFixedIncomeUsTreasuriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assets.fixed_income.us_treasuries.get({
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

export function getV1CalendarQueryKey(options?: Parameters<typeof client.v1.calendar.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/calendar', keyArgs] as const
}

export function getV1CalendarQueryOptions(options?: Parameters<typeof client.v1.calendar.get>[0]) {
  return {
    queryKey: getV1CalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.v1.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.calendar.get({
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

export function getV1CashInterestAprTiersQueryKey() {
  return ['v1', '/v1/cash_interest/apr_tiers'] as const
}

export function getV1CashInterestAprTiersQueryOptions(
  options?: Parameters<typeof client.v1.cash_interest.apr_tiers.get>[0],
) {
  return {
    queryKey: getV1CashInterestAprTiersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.cash_interest.apr_tiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CashInterestAprTiers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.cash_interest.apr_tiers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.cash_interest.apr_tiers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.cash_interest.apr_tiers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.cash_interest.apr_tiers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CashInterestAprTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cash_interest.apr_tiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CashInterestAprTiersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.cash_interest.apr_tiers.get({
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

export function getV1ClockQueryKey() {
  return ['v1', '/v1/clock'] as const
}

export function getV1ClockQueryOptions(options?: Parameters<typeof client.v1.clock.get>[0]) {
  return {
    queryKey: getV1ClockQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.clock.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ClockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ClockQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.clock.get({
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

export function getV1CorporateActionsAnnouncementsQueryKey(
  options: Parameters<typeof client.v1.corporate_actions.announcements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/corporate_actions/announcements', keyArgs] as const
}

export function getV1CorporateActionsAnnouncementsQueryOptions(
  options: Parameters<typeof client.v1.corporate_actions.announcements.get>[0],
) {
  return {
    queryKey: getV1CorporateActionsAnnouncementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.corporate_actions.announcements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CorporateActionsAnnouncements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.corporate_actions.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.corporate_actions.announcements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.corporate_actions.announcements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.corporate_actions.announcements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CorporateActionsAnnouncementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.corporate_actions.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CorporateActionsAnnouncementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.corporate_actions.announcements.get({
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

export function getV1CorporateActionsAnnouncementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.corporate_actions.announcements>[0]>,
) {
  return ['v1', '/v1/corporate_actions/announcements/{id}', toValue(params)] as const
}

export function getV1CorporateActionsAnnouncementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.corporate_actions.announcements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CorporateActionsAnnouncementsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.corporate_actions
        .announcements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CorporateActionsAnnouncementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.corporate_actions.announcements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CorporateActionsAnnouncementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.corporate_actions.announcements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CorporateActionsAnnouncementsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.corporate_actions
          .announcements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CountryInfoQueryKey() {
  return ['v1', '/v1/country-info'] as const
}

export function getV1CountryInfoQueryOptions(
  options?: Parameters<(typeof client.v1)['country-info']['get']>[0],
) {
  return {
    queryKey: getV1CountryInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['country-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1CountryInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['country-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['country-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['country-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['country-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CountryInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['country-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CountryInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['country-info'].get({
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

export function getV1EventsAccountsStatusQueryKey(
  options?: Parameters<typeof client.v1.events.accounts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/accounts/status', keyArgs] as const
}

export function getV1EventsAccountsStatusQueryOptions(
  options?: Parameters<typeof client.v1.events.accounts.status.get>[0],
) {
  return {
    queryKey: getV1EventsAccountsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.events.accounts.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsAccountsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.events.accounts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.accounts.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.events.accounts.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.events.accounts.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventsAccountsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.accounts.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventsAccountsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.events.accounts.status.get({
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

export function getV1EventsJournalsStatusQueryKey(
  options?: Parameters<typeof client.v1.events.journals.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/journals/status', keyArgs] as const
}

export function getV1EventsJournalsStatusQueryOptions(
  options?: Parameters<typeof client.v1.events.journals.status.get>[0],
) {
  return {
    queryKey: getV1EventsJournalsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.events.journals.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsJournalsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.events.journals.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.journals.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.events.journals.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.events.journals.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventsJournalsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.journals.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventsJournalsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.events.journals.status.get({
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

export function getV1EventsNtaQueryKey(options?: Parameters<typeof client.v1.events.nta.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/nta', keyArgs] as const
}

export function getV1EventsNtaQueryOptions(
  options?: Parameters<typeof client.v1.events.nta.get>[0],
) {
  return {
    queryKey: getV1EventsNtaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.events.nta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsNta<
  TData = Extract<Awaited<ReturnType<typeof client.v1.events.nta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.nta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.events.nta.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.events.nta.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EventsNtaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.nta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventsNtaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.events.nta.get({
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

export function getV1EventsTransfersStatusQueryKey(
  options?: Parameters<typeof client.v1.events.transfers.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events/transfers/status', keyArgs] as const
}

export function getV1EventsTransfersStatusQueryOptions(
  options?: Parameters<typeof client.v1.events.transfers.status.get>[0],
) {
  return {
    queryKey: getV1EventsTransfersStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.events.transfers.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EventsTransfersStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.events.transfers.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.events.transfers.status.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.events.transfers.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.events.transfers.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EventsTransfersStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.transfers.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EventsTransfersStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.events.transfers.status.get({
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

export function getV1FpslAnalyticsAccountIdLoansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fpsl.analytics>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/fpsl/analytics/{account_id}/loans', toValue(params), keyArgs] as const
}

export function getV1FpslAnalyticsAccountIdLoansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fpsl.analytics>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1FpslAnalyticsAccountIdLoansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.fpsl
        .analytics(toValue(params))
        .loans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1FpslAnalyticsAccountIdLoans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.fpsl.analytics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FpslAnalyticsAccountIdLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.fpsl.analytics>['loans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1FpslAnalyticsAccountIdLoansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.fpsl
          .analytics(toValue(params))
          .loans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FpslLoansQueryKey(options?: Parameters<typeof client.v1.fpsl.loans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/fpsl/loans', keyArgs] as const
}

export function getV1FpslLoansQueryOptions(
  options?: Parameters<typeof client.v1.fpsl.loans.get>[0],
) {
  return {
    queryKey: getV1FpslLoansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.fpsl.loans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FpslLoans<
  TData = Extract<Awaited<ReturnType<typeof client.v1.fpsl.loans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.fpsl.loans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.fpsl.loans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.fpsl.loans.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FpslLoansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.fpsl.loans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FpslLoansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.fpsl.loans.get({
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

export function getV1FpslTiersQueryKey() {
  return ['v1', '/v1/fpsl/tiers'] as const
}

export function getV1FpslTiersQueryOptions(
  options?: Parameters<typeof client.v1.fpsl.tiers.get>[0],
) {
  return {
    queryKey: getV1FpslTiersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.fpsl.tiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FpslTiers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.fpsl.tiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.fpsl.tiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.fpsl.tiers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.fpsl.tiers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FpslTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.fpsl.tiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FpslTiersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.fpsl.tiers.get({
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

export function getV1InstantFundingQueryKey(
  options?: Parameters<typeof client.v1.instant_funding.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/instant_funding', keyArgs] as const
}

export function getV1InstantFundingQueryOptions(
  options?: Parameters<typeof client.v1.instant_funding.get>[0],
) {
  return {
    queryKey: getV1InstantFundingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFunding<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.instant_funding.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instant_funding.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.instant_funding.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InstantFundingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding.get({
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

export function getPostV1InstantFundingMutationKey() {
  return ['v1', '/v1/instant_funding', 'POST'] as const
}

export function getPostV1InstantFundingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instant_funding.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.instant_funding.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.instant_funding.post>[0]
      options?: Parameters<typeof client.v1.instant_funding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InstantFundingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.instant_funding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InstantFunding<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instant_funding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.instant_funding.post>[0]
            options?: Parameters<typeof client.v1.instant_funding.post>[1]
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
  const mutationDefaults = getPostV1InstantFundingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1InstantFundingInstantFundingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding>[0]>,
) {
  return ['v1', '/v1/instant_funding/{instant_funding_id}', toValue(params)] as const
}

export function getV1InstantFundingInstantFundingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.instant_funding>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1InstantFundingInstantFundingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .instant_funding(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingInstantFundingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingInstantFundingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.instant_funding>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InstantFundingInstantFundingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .instant_funding(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1InstantFundingInstantFundingIdMutationKey() {
  return ['v1', '/v1/instant_funding/{instant_funding_id}', 'DELETE'] as const
}

export function getDeleteV1InstantFundingInstantFundingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.instant_funding>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.instant_funding>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1InstantFundingInstantFundingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.instant_funding(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1InstantFundingInstantFundingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.instant_funding>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.instant_funding>['delete']>[1]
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
  const mutationDefaults = getDeleteV1InstantFundingInstantFundingIdMutationOptions<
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

export function getV1InstantFundingLimitsQueryKey() {
  return ['v1', '/v1/instant_funding/limits'] as const
}

export function getV1InstantFundingLimitsQueryOptions(
  options?: Parameters<typeof client.v1.instant_funding.limits.get>[0],
) {
  return {
    queryKey: getV1InstantFundingLimitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.instant_funding.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instant_funding.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.limits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.limits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.instant_funding.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InstantFundingLimitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding.limits.get({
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

export function getV1InstantFundingLimitsAccountsQueryKey(
  options: Parameters<typeof client.v1.instant_funding.limits.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/instant_funding/limits/accounts', keyArgs] as const
}

export function getV1InstantFundingLimitsAccountsQueryOptions(
  options: Parameters<typeof client.v1.instant_funding.limits.accounts.get>[0],
) {
  return {
    queryKey: getV1InstantFundingLimitsAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding.limits.accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingLimitsAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.instant_funding.limits.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instant_funding.limits.accounts.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.limits.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.limits.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingLimitsAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.instant_funding.limits.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InstantFundingLimitsAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding.limits.accounts.get({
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

export function getV1InstantFundingReportsQueryKey(
  options?: Parameters<typeof client.v1.instant_funding.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/instant_funding/reports', keyArgs] as const
}

export function getV1InstantFundingReportsQueryOptions(
  options?: Parameters<typeof client.v1.instant_funding.reports.get>[0],
) {
  return {
    queryKey: getV1InstantFundingReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.instant_funding.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instant_funding.reports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.instant_funding.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InstantFundingReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding.reports.get({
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

export function getV1InstantFundingSettlementsQueryKey(
  options?: Parameters<typeof client.v1.instant_funding.settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/instant_funding/settlements', keyArgs] as const
}

export function getV1InstantFundingSettlementsQueryOptions(
  options?: Parameters<typeof client.v1.instant_funding.settlements.get>[0],
) {
  return {
    queryKey: getV1InstantFundingSettlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding.settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingSettlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.instant_funding.settlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instant_funding.settlements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.settlements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.settlements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingSettlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.instant_funding.settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InstantFundingSettlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding.settlements.get({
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

export function getPostV1InstantFundingSettlementsMutationKey() {
  return ['v1', '/v1/instant_funding/settlements', 'POST'] as const
}

export function getPostV1InstantFundingSettlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instant_funding.settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.instant_funding.settlements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.instant_funding.settlements.post>[0]
      options?: Parameters<typeof client.v1.instant_funding.settlements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InstantFundingSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.instant_funding.settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InstantFundingSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instant_funding.settlements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.instant_funding.settlements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.instant_funding.settlements.post>[0]
            options?: Parameters<typeof client.v1.instant_funding.settlements.post>[1]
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
  const mutationDefaults = getPostV1InstantFundingSettlementsMutationOptions<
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

export function getV1InstantFundingSettlementsSettlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding.settlements>[0]>,
) {
  return ['v1', '/v1/instant_funding/settlements/{settlement_id}', toValue(params)] as const
}

export function getV1InstantFundingSettlementsSettlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.instant_funding.settlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1InstantFundingSettlementsSettlementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.instant_funding
        .settlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1InstantFundingSettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding.settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding.settlements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.instant_funding.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding.settlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.instant_funding.settlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InstantFundingSettlementsSettlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.instant_funding.settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InstantFundingSettlementsSettlementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.instant_funding
          .settlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IposQueryKey(options?: Parameters<typeof client.v1.ipos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ipos', keyArgs] as const
}

export function getV1IposQueryOptions(options?: Parameters<typeof client.v1.ipos.get>[0]) {
  return {
    queryKey: getV1IposQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Ipos<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ipos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ipos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.ipos.get>>, { error: null }>['data'],
          ReturnType<typeof getV1IposQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IposQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ipos.get({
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

export function getV1IposOfferingReferenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ipos>[0]>,
) {
  return ['v1', '/v1/ipos/{offering_reference}', toValue(params)] as const
}

export function getV1IposOfferingReferenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ipos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ipos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IposOfferingReferenceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .ipos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IposOfferingReference<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ipos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ipos>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ipos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ipos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ipos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IposOfferingReferenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ipos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IposOfferingReferenceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .ipos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1JitSettlementsQueryKey(
  options?: Parameters<typeof client.v1.jit.settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/jit/settlements', keyArgs] as const
}

export function getV1JitSettlementsQueryOptions(
  options?: Parameters<typeof client.v1.jit.settlements.get>[0],
) {
  return {
    queryKey: getV1JitSettlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.jit.settlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1JitSettlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.jit.settlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jit.settlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jit.settlements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.jit.settlements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JitSettlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.jit.settlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1JitSettlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.jit.settlements.get({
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

export function getPostV1JitSettlementsMutationKey() {
  return ['v1', '/v1/jit/settlements', 'POST'] as const
}

export function getPostV1JitSettlementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jit.settlements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.jit.settlements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.jit.settlements.post>[0]
      options?: Parameters<typeof client.v1.jit.settlements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JitSettlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.jit.settlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JitSettlements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jit.settlements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.jit.settlements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.jit.settlements.post>[0]
            options?: Parameters<typeof client.v1.jit.settlements.post>[1]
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
  const mutationDefaults = getPostV1JitSettlementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JitSettlementsSettlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jit.settlements>[0]>,
) {
  return ['v1', '/v1/jit/settlements/{settlement_id}', toValue(params)] as const
}

export function getV1JitSettlementsSettlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jit.settlements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.jit.settlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JitSettlementsSettlementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.jit
        .settlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1JitSettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.jit.settlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.jit.settlements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.jit.settlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jit.settlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.jit.settlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JitSettlementsSettlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.jit.settlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1JitSettlementsSettlementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.jit
          .settlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1JournalsQueryKey(options?: Parameters<typeof client.v1.journals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/journals', keyArgs] as const
}

export function getV1JournalsQueryOptions(options?: Parameters<typeof client.v1.journals.get>[0]) {
  return {
    queryKey: getV1JournalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.journals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Journals<
  TData = Extract<Awaited<ReturnType<typeof client.v1.journals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.journals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.journals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.journals.get>>, { error: null }>['data'],
          ReturnType<typeof getV1JournalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.journals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1JournalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.journals.get({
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

export function getPostV1JournalsMutationKey() {
  return ['v1', '/v1/journals', 'POST'] as const
}

export function getPostV1JournalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.journals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.journals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.journals.post>[0]
      options?: Parameters<typeof client.v1.journals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JournalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.journals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Journals<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.journals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.journals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.journals.post>[0]
            options?: Parameters<typeof client.v1.journals.post>[1]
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
  const mutationDefaults = getPostV1JournalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1JournalsJournalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.journals>[0]>,
) {
  return ['v1', '/v1/journals/{journal_id}', toValue(params)] as const
}

export function getV1JournalsJournalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.journals>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.journals>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1JournalsJournalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .journals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1JournalsJournalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.journals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.journals>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.journals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.journals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.journals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1JournalsJournalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.journals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1JournalsJournalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .journals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1JournalsJournalIdMutationKey() {
  return ['v1', '/v1/journals/{journal_id}', 'DELETE'] as const
}

export function getDeleteV1JournalsJournalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.journals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.journals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.journals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.journals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.journals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1JournalsJournalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.journals(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1JournalsJournalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.journals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.journals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.journals>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.journals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.journals>['delete']>[1]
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
  const mutationDefaults = getDeleteV1JournalsJournalIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1JournalsBatchMutationKey() {
  return ['v1', '/v1/journals/batch', 'POST'] as const
}

export function getPostV1JournalsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.journals.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.journals.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.journals.batch.post>[0]
      options?: Parameters<typeof client.v1.journals.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JournalsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.journals.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JournalsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.journals.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.journals.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.journals.batch.post>[0]
            options?: Parameters<typeof client.v1.journals.batch.post>[1]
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
  const mutationDefaults = getPostV1JournalsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1JournalsReverseBatchMutationKey() {
  return ['v1', '/v1/journals/reverse_batch', 'POST'] as const
}

export function getPostV1JournalsReverseBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.journals.reverse_batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.journals.reverse_batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.journals.reverse_batch.post>[0]
      options?: Parameters<typeof client.v1.journals.reverse_batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JournalsReverseBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.journals.reverse_batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1JournalsReverseBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.journals.reverse_batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.journals.reverse_batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.journals.reverse_batch.post>[0]
            options?: Parameters<typeof client.v1.journals.reverse_batch.post>[1]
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
  const mutationDefaults = getPostV1JournalsReverseBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OauthAuthorizeMutationKey() {
  return ['v1', '/v1/oauth/authorize', 'POST'] as const
}

export function getPostV1OauthAuthorizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oauth.authorize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.oauth.authorize.post>[0]
      options?: Parameters<typeof client.v1.oauth.authorize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OauthAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.oauth.authorize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.authorize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.oauth.authorize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.oauth.authorize.post>[0]
            options?: Parameters<typeof client.v1.oauth.authorize.post>[1]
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
  const mutationDefaults = getPostV1OauthAuthorizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OauthClientsClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.oauth.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.oauth.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/oauth/clients/{client_id}', toValue(params), keyArgs] as const
}

export function getV1OauthClientsClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.oauth.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.oauth.clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OauthClientsClientIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.oauth
        .clients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1OauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.oauth.clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OauthClientsClientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.oauth.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1OauthClientsClientIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.oauth
          .clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1OauthTokenMutationKey() {
  return ['v1', '/v1/oauth/token', 'POST'] as const
}

export function getPostV1OauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.oauth.token.post>[0]
      options?: Parameters<typeof client.v1.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.oauth.token.post>[0]
            options?: Parameters<typeof client.v1.oauth.token.post>[1]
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
  const mutationDefaults = getPostV1OauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OptionsContractsQueryKey(
  options?: Parameters<typeof client.v1.options.contracts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/options/contracts', keyArgs] as const
}

export function getV1OptionsContractsQueryOptions(
  options?: Parameters<typeof client.v1.options.contracts.get>[0],
) {
  return {
    queryKey: getV1OptionsContractsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.options.contracts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OptionsContracts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.options.contracts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.options.contracts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.options.contracts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.options.contracts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OptionsContractsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.options.contracts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OptionsContractsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.options.contracts.get({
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

export function getV1OptionsContractsSymbolOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.options.contracts>[0]>,
) {
  return ['v1', '/v1/options/contracts/{symbol_or_id}', toValue(params)] as const
}

export function getV1OptionsContractsSymbolOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.options.contracts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.options.contracts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OptionsContractsSymbolOrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.options
        .contracts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1OptionsContractsSymbolOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.options.contracts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.options.contracts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.options.contracts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.options.contracts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.options.contracts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OptionsContractsSymbolOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.options.contracts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1OptionsContractsSymbolOrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.options
          .contracts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1RebalancingPortfoliosQueryKey(
  options?: Parameters<typeof client.v1.rebalancing.portfolios.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/rebalancing/portfolios', keyArgs] as const
}

export function getV1RebalancingPortfoliosQueryOptions(
  options?: Parameters<typeof client.v1.rebalancing.portfolios.get>[0],
) {
  return {
    queryKey: getV1RebalancingPortfoliosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing.portfolios.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingPortfolios<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingPortfoliosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.rebalancing.portfolios.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1RebalancingPortfoliosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing.portfolios.get({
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

export function getPostV1RebalancingPortfoliosMutationKey() {
  return ['v1', '/v1/rebalancing/portfolios', 'POST'] as const
}

export function getPostV1RebalancingPortfoliosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rebalancing.portfolios.post>[0]
      options?: Parameters<typeof client.v1.rebalancing.portfolios.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RebalancingPortfoliosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing.portfolios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RebalancingPortfolios<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.portfolios.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.rebalancing.portfolios.post>[0]
            options?: Parameters<typeof client.v1.rebalancing.portfolios.post>[1]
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
  const mutationDefaults = getPostV1RebalancingPortfoliosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RebalancingPortfoliosPortfolioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>,
) {
  return ['v1', '/v1/rebalancing/portfolios/{portfolio_id}', toValue(params)] as const
}

export function getV1RebalancingPortfoliosPortfolioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RebalancingPortfoliosPortfolioIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing
        .portfolios(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingPortfoliosPortfolioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingPortfoliosPortfolioIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RebalancingPortfoliosPortfolioIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing
          .portfolios(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1RebalancingPortfoliosPortfolioIdMutationKey() {
  return ['v1', '/v1/rebalancing/portfolios/{portfolio_id}', 'DELETE'] as const
}

export function getDeleteV1RebalancingPortfoliosPortfolioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RebalancingPortfoliosPortfolioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing
        .portfolios(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RebalancingPortfoliosPortfolioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['delete']>[1]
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
  const mutationDefaults = getDeleteV1RebalancingPortfoliosPortfolioIdMutationOptions<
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

export function getPatchV1RebalancingPortfoliosPortfolioIdMutationKey() {
  return ['v1', '/v1/rebalancing/portfolios/{portfolio_id}', 'PATCH'] as const
}

export function getPatchV1RebalancingPortfoliosPortfolioIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1RebalancingPortfoliosPortfolioIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing
        .portfolios(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1RebalancingPortfoliosPortfolioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.portfolios>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.rebalancing.portfolios>['patch']>[1]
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
  const mutationDefaults = getPatchV1RebalancingPortfoliosPortfolioIdMutationOptions<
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

export function getV1RebalancingRunsQueryKey(
  options?: Parameters<typeof client.v1.rebalancing.runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/rebalancing/runs', keyArgs] as const
}

export function getV1RebalancingRunsQueryOptions(
  options?: Parameters<typeof client.v1.rebalancing.runs.get>[0],
) {
  return {
    queryKey: getV1RebalancingRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing.runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rebalancing.runs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rebalancing.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.runs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.runs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.rebalancing.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1RebalancingRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing.runs.get({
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

export function getPostV1RebalancingRunsMutationKey() {
  return ['v1', '/v1/rebalancing/runs', 'POST'] as const
}

export function getPostV1RebalancingRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rebalancing.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rebalancing.runs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rebalancing.runs.post>[0]
      options?: Parameters<typeof client.v1.rebalancing.runs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RebalancingRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing.runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RebalancingRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rebalancing.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.runs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.rebalancing.runs.post>[0]
            options?: Parameters<typeof client.v1.rebalancing.runs.post>[1]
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
  const mutationDefaults = getPostV1RebalancingRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RebalancingRunsRunIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.runs>[0]>,
) {
  return ['v1', '/v1/rebalancing/runs/{run_id}', toValue(params)] as const
}

export function getV1RebalancingRunsRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RebalancingRunsRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing
        .runs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RebalancingRunsRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing
          .runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1RebalancingRunsRunIdMutationKey() {
  return ['v1', '/v1/rebalancing/runs/{run_id}', 'DELETE'] as const
}

export function getDeleteV1RebalancingRunsRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.runs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RebalancingRunsRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing
        .runs(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RebalancingRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.runs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.rebalancing.runs>['delete']>[1]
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
  const mutationDefaults = getDeleteV1RebalancingRunsRunIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RebalancingSubscriptionsQueryKey(
  options?: Parameters<typeof client.v1.rebalancing.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/rebalancing/subscriptions', keyArgs] as const
}

export function getV1RebalancingSubscriptionsQueryOptions(
  options?: Parameters<typeof client.v1.rebalancing.subscriptions.get>[0],
) {
  return {
    queryKey: getV1RebalancingSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.rebalancing.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1RebalancingSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing.subscriptions.get({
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

export function getPostV1RebalancingSubscriptionsMutationKey() {
  return ['v1', '/v1/rebalancing/subscriptions', 'POST'] as const
}

export function getPostV1RebalancingSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rebalancing.subscriptions.post>[0]
      options?: Parameters<typeof client.v1.rebalancing.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RebalancingSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RebalancingSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.rebalancing.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.rebalancing.subscriptions.post>[0]
            options?: Parameters<typeof client.v1.rebalancing.subscriptions.post>[1]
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
  const mutationDefaults = getPostV1RebalancingSubscriptionsMutationOptions<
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

export function getV1RebalancingSubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.subscriptions>[0]>,
) {
  return ['v1', '/v1/rebalancing/subscriptions/{subscription_id}', toValue(params)] as const
}

export function getV1RebalancingSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RebalancingSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.rebalancing
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1RebalancingSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RebalancingSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rebalancing.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RebalancingSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.rebalancing
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1RebalancingSubscriptionsSubscriptionIdMutationKey() {
  return ['v1', '/v1/rebalancing/subscriptions/{subscription_id}', 'DELETE'] as const
}

export function getDeleteV1RebalancingSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RebalancingSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rebalancing
        .subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RebalancingSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.rebalancing.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.rebalancing.subscriptions>['delete']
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
  const mutationDefaults = getDeleteV1RebalancingSubscriptionsSubscriptionIdMutationOptions<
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

export function getV1ReportingEodAggregatePositionsQueryKey(
  options: Parameters<typeof client.v1.reporting.eod.aggregate_positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reporting/eod/aggregate_positions', keyArgs] as const
}

export function getV1ReportingEodAggregatePositionsQueryOptions(
  options: Parameters<typeof client.v1.reporting.eod.aggregate_positions.get>[0],
) {
  return {
    queryKey: getV1ReportingEodAggregatePositionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reporting.eod.aggregate_positions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportingEodAggregatePositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.eod.aggregate_positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reporting.eod.aggregate_positions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.aggregate_positions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.aggregate_positions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportingEodAggregatePositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.reporting.eod.aggregate_positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportingEodAggregatePositionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reporting.eod.aggregate_positions.get({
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

export function getV1ReportingEodCashInterestQueryKey(
  options?: Parameters<typeof client.v1.reporting.eod.cash_interest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reporting/eod/cash_interest', keyArgs] as const
}

export function getV1ReportingEodCashInterestQueryOptions(
  options?: Parameters<typeof client.v1.reporting.eod.cash_interest.get>[0],
) {
  return {
    queryKey: getV1ReportingEodCashInterestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reporting.eod.cash_interest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportingEodCashInterest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.eod.cash_interest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reporting.eod.cash_interest.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.cash_interest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.cash_interest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportingEodCashInterestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reporting.eod.cash_interest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportingEodCashInterestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reporting.eod.cash_interest.get({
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

export function getV1ReportingEodPositionsQueryKey(
  options?: Parameters<typeof client.v1.reporting.eod.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reporting/eod/positions', keyArgs] as const
}

export function getV1ReportingEodPositionsQueryOptions(
  options?: Parameters<typeof client.v1.reporting.eod.positions.get>[0],
) {
  return {
    queryKey: getV1ReportingEodPositionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.reporting.eod.positions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportingEodPositions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.reporting.eod.positions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.reporting.eod.positions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.positions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.reporting.eod.positions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportingEodPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reporting.eod.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportingEodPositionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.reporting.eod.positions.get({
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

export function getPostV1TestingIncomingWiresMutationKey() {
  return ['v1', '/v1/testing/incoming_wires', 'POST'] as const
}

export function getPostV1TestingIncomingWiresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.testing.incoming_wires.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.testing.incoming_wires.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.testing.incoming_wires.post>[0]
      options?: Parameters<typeof client.v1.testing.incoming_wires.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TestingIncomingWiresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.testing.incoming_wires.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TestingIncomingWires<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.testing.incoming_wires.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.testing.incoming_wires.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.testing.incoming_wires.post>[0]
            options?: Parameters<typeof client.v1.testing.incoming_wires.post>[1]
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
  const mutationDefaults = getPostV1TestingIncomingWiresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TradingAccountsAccountIdAccountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
) {
  return ['v1', '/v1/trading/accounts/{account_id}/account', toValue(params)] as const
}

export function getV1TradingAccountsAccountIdAccountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['account']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdAccountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .account.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['account']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['account']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['account']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['account']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdAccountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .account.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1TradingAccountsAccountIdAccountConfigurationsMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/account/configurations', 'PATCH'] as const
}

export function getPatchV1TradingAccountsAccountIdAccountConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TradingAccountsAccountIdAccountConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .account.configurations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TradingAccountsAccountIdAccountConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['account']['configurations']['patch']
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
  const mutationDefaults = getPatchV1TradingAccountsAccountIdAccountConfigurationsMutationOptions<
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

export function getV1TradingAccountsAccountIdAccountPortfolioHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.trading.accounts>['account']['portfolio']['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/account/portfolio/history',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1TradingAccountsAccountIdAccountPortfolioHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.trading.accounts>['account']['portfolio']['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TradingAccountsAccountIdAccountPortfolioHistoryQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .account.portfolio.history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdAccountPortfolioHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.trading.accounts>['account']['portfolio']['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.trading.accounts>['account']['portfolio']['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.trading.accounts
                >['account']['portfolio']['history']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.trading.accounts
                >['account']['portfolio']['history']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdAccountPortfolioHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.trading.accounts>['account']['portfolio']['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TradingAccountsAccountIdAccountPortfolioHistoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .account.portfolio.history.get({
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

export function getV1TradingAccountsAccountIdLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
) {
  return ['v1', '/v1/trading/accounts/{account_id}/limits', toValue(params)] as const
}

export function getV1TradingAccountsAccountIdLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TradingAccountsAccountIdOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/trading/accounts/{account_id}/orders', toValue(params), keyArgs] as const
}

export function getV1TradingAccountsAccountIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .orders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TradingAccountsAccountIdOrdersMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/orders', 'POST'] as const
}

export function getPostV1TradingAccountsAccountIdOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TradingAccountsAccountIdOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['post']>[1]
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
  const mutationDefaults = getPostV1TradingAccountsAccountIdOrdersMutationOptions<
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

export function getDeleteV1TradingAccountsAccountIdOrdersMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/orders', 'DELETE'] as const
}

export function getDeleteV1TradingAccountsAccountIdOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['orders']['delete']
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
  const mutationDefaults = getDeleteV1TradingAccountsAccountIdOrdersMutationOptions<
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

export function getV1TradingAccountsAccountIdOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
) {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/orders/{order_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TradingAccountsAccountIdOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdOrdersOrderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .orders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TradingAccountsAccountIdOrdersOrderIdMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/orders/{order_id}', 'DELETE'] as const
}

export function getDeleteV1TradingAccountsAccountIdOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['delete']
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
  const mutationDefaults = getDeleteV1TradingAccountsAccountIdOrdersOrderIdMutationOptions<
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

export function getPatchV1TradingAccountsAccountIdOrdersOrderIdMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/orders/{order_id}', 'PATCH'] as const
}

export function getPatchV1TradingAccountsAccountIdOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TradingAccountsAccountIdOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TradingAccountsAccountIdOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.trading.accounts>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']>['patch']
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
  const mutationDefaults = getPatchV1TradingAccountsAccountIdOrdersOrderIdMutationOptions<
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

export function getPostV1TradingAccountsAccountIdOrdersEstimationMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/orders/estimation', 'POST'] as const
}

export function getPostV1TradingAccountsAccountIdOrdersEstimationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TradingAccountsAccountIdOrdersEstimationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .orders.estimation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdOrdersEstimation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['orders']['estimation']['post']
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
  const mutationDefaults = getPostV1TradingAccountsAccountIdOrdersEstimationMutationOptions<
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

export function getV1TradingAccountsAccountIdOrdersByClientOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/orders:by_client_order_id',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1TradingAccountsAccountIdOrdersByClientOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TradingAccountsAccountIdOrdersByClientOrderIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        ['orders:by_client_order_id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdOrdersByClientOrderId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdOrdersByClientOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.trading.accounts>['orders:by_client_order_id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TradingAccountsAccountIdOrdersByClientOrderIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          ['orders:by_client_order_id'].get({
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

export function getV1TradingAccountsAccountIdPositionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
) {
  return ['v1', '/v1/trading/accounts/{account_id}/positions', toValue(params)] as const
}

export function getV1TradingAccountsAccountIdPositionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdPositionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdPositionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .positions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TradingAccountsAccountIdPositionsMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/positions', 'DELETE'] as const
}

export function getDeleteV1TradingAccountsAccountIdPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['positions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['positions']['delete']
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
  const mutationDefaults = getDeleteV1TradingAccountsAccountIdPositionsMutationOptions<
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

export function getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
) {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/positions/{symbol_or_asset_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdPositionsSymbolOrAssetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .positions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdMutationKey() {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/positions/{symbol_or_asset_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['delete']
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
    getDeleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdMutationOptions<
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

export function getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseMutationKey() {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/positions/{symbol_or_contract_id}/do-not-exercise',
    'POST',
  ] as const
}

export function getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.trading.accounts>['positions']
        >['do-not-exercise']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.trading.accounts>['positions']
          >['do-not-exercise']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.trading.accounts>['positions']
        >['do-not-exercise']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.trading.accounts>['positions']
        >['do-not-exercise']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions(toValue(params2))
        ['do-not-exercise'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.trading.accounts>['positions']
        >['do-not-exercise']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.trading.accounts>['positions']
                >['do-not-exercise']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['positions']
              >['do-not-exercise']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['positions']
              >['do-not-exercise']['post']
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
    getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseMutationOptions<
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

export function getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseMutationKey() {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/positions/{symbol_or_contract_id}/exercise',
    'POST',
  ] as const
}

export function getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['exercise']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['exercise']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['exercise']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['exercise']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .positions(toValue(params2))
        .exercise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['positions']>['exercise']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['positions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.trading.accounts>['positions']
                >['exercise']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['positions']
              >['exercise']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.trading.accounts>['positions']
              >['exercise']['post']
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
    getPostV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseMutationOptions<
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

export function getV1TradingAccountsAccountIdWatchlistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
) {
  return ['v1', '/v1/trading/accounts/{account_id}/watchlists', toValue(params)] as const
}

export function getV1TradingAccountsAccountIdWatchlistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TradingAccountsAccountIdWatchlistsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdWatchlists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdWatchlistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TradingAccountsAccountIdWatchlistsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .watchlists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TradingAccountsAccountIdWatchlistsMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/watchlists', 'POST'] as const
}

export function getPostV1TradingAccountsAccountIdWatchlistsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TradingAccountsAccountIdWatchlistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdWatchlists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.trading.accounts>['watchlists']['post']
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
  const mutationDefaults = getPostV1TradingAccountsAccountIdWatchlistsMutationOptions<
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

export function getV1TradingAccountsAccountIdWatchlistsWatchlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
) {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1TradingAccountsAccountIdWatchlistsWatchlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1TradingAccountsAccountIdWatchlistsWatchlistIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TradingAccountsAccountIdWatchlistsWatchlistId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TradingAccountsAccountIdWatchlistsWatchlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1TradingAccountsAccountIdWatchlistsWatchlistIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.trading
          .accounts(toValue(params))
          .watchlists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}', 'PUT'] as const
}

export function getPutV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1TradingAccountsAccountIdWatchlistsWatchlistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['put']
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
  const mutationDefaults = getPutV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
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

export function getPostV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}', 'POST'] as const
}

export function getPostV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TradingAccountsAccountIdWatchlistsWatchlistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['post']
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
  const mutationDefaults = getPostV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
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

export function getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey() {
  return ['v1', '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}', 'DELETE'] as const
}

export function getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdWatchlistsWatchlistId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>['delete']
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
  const mutationDefaults = getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdMutationOptions<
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

export function getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolMutationKey() {
  return [
    'v1',
    '/v1/trading/accounts/{account_id}/watchlists/{watchlist_id}/{symbol}',
    'DELETE',
  ] as const
}

export function getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.trading
        .accounts(toValue(params))
        .watchlists(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.trading.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.trading.accounts>['watchlists']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.trading.accounts>['watchlists']>
              >['delete']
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
    getDeleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TransfersJitLedgerIdBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transfers.jit>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transfers/jit/{ledger_id}/balances', toValue(params), keyArgs] as const
}

export function getV1TransfersJitLedgerIdBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transfers.jit>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TransfersJitLedgerIdBalancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transfers
        .jit(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransfersJitLedgerIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.transfers.jit>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransfersJitLedgerIdBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transfers.jit>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TransfersJitLedgerIdBalancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transfers
          .jit(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TransfersJitLedgersQueryKey() {
  return ['v1', '/v1/transfers/jit/ledgers'] as const
}

export function getV1TransfersJitLedgersQueryOptions(
  options?: Parameters<typeof client.v1.transfers.jit.ledgers.get>[0],
) {
  return {
    queryKey: getV1TransfersJitLedgersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transfers.jit.ledgers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransfersJitLedgers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transfers.jit.ledgers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfers.jit.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.ledgers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.ledgers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransfersJitLedgersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transfers.jit.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransfersJitLedgersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transfers.jit.ledgers.get({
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

export function getV1TransfersJitLimitsQueryKey() {
  return ['v1', '/v1/transfers/jit/limits'] as const
}

export function getV1TransfersJitLimitsQueryOptions(
  options?: Parameters<typeof client.v1.transfers.jit.limits.get>[0],
) {
  return {
    queryKey: getV1TransfersJitLimitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transfers.jit.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransfersJitLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transfers.jit.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfers.jit.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.limits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.limits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransfersJitLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.transfers.jit.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransfersJitLimitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transfers.jit.limits.get({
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

export function getV1TransfersJitReportsQueryKey(
  options: Parameters<typeof client.v1.transfers.jit.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transfers/jit/reports', keyArgs] as const
}

export function getV1TransfersJitReportsQueryOptions(
  options: Parameters<typeof client.v1.transfers.jit.reports.get>[0],
) {
  return {
    queryKey: getV1TransfersJitReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.transfers.jit.reports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TransfersJitReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.transfers.jit.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transfers.jit.reports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.transfers.jit.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TransfersJitReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.transfers.jit.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TransfersJitReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.transfers.jit.reports.get({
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

export function getV1WalletsFeesEstimateQueryKey(
  options?: Parameters<typeof client.v1.wallets.fees.estimate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/wallets/fees/estimate', keyArgs] as const
}

export function getV1WalletsFeesEstimateQueryOptions(
  options?: Parameters<typeof client.v1.wallets.fees.estimate.get>[0],
) {
  return {
    queryKey: getV1WalletsFeesEstimateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.wallets.fees.estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WalletsFeesEstimate<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.wallets.fees.estimate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.wallets.fees.estimate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.wallets.fees.estimate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.wallets.fees.estimate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WalletsFeesEstimateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.wallets.fees.estimate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WalletsFeesEstimateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.wallets.fees.estimate.get({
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

export function getV1WalletsTravelRuleVaspsQueryKey(
  options?: Parameters<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/wallets/travel-rule/vasps', keyArgs] as const
}

export function getV1WalletsTravelRuleVaspsQueryOptions(
  options?: Parameters<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>[0],
) {
  return {
    queryKey: getV1WalletsTravelRuleVaspsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.wallets['travel-rule'].vasps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1WalletsTravelRuleVasps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WalletsTravelRuleVaspsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.wallets)['travel-rule']['vasps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WalletsTravelRuleVaspsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.wallets['travel-rule'].vasps.get({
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

export function getV2beta1AccountsAccountIdEventsActivitiesEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>[0]
  >,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{account_id}/events/activities/{event_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdEventsActivitiesEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdEventsActivitiesEventIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .events.activities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1AccountsAccountIdEventsActivitiesEventId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2beta1.accounts>['events']['activities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2beta1.accounts>['events']['activities']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdEventsActivitiesEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['events']['activities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdEventsActivitiesEventIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .events.activities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1EventsActivitiesQueryKey(
  options?: Parameters<typeof client.v2beta1.events.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/events/activities', keyArgs] as const
}

export function getV2beta1EventsActivitiesQueryOptions(
  options?: Parameters<typeof client.v2beta1.events.activities.get>[0],
) {
  return {
    queryKey: getV2beta1EventsActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1.events.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1EventsActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2beta1.events.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1EventsActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2beta1.events.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2beta1EventsActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1.events.activities.get({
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

export function getV2CalendarMarketQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.calendar>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/calendar/{market}', toValue(params), keyArgs] as const
}

export function getV2CalendarMarketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.calendar>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CalendarMarketQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .calendar(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CalendarMarket<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.calendar>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.calendar>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.calendar>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CalendarMarketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.calendar>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CalendarMarketQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .calendar(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ClockQueryKey(options?: Parameters<typeof client.v2.clock.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/clock', keyArgs] as const
}

export function getV2ClockQueryOptions(options?: Parameters<typeof client.v2.clock.get>[0]) {
  return {
    queryKey: getV2ClockQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.clock.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Clock<
  TData = Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.clock.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.clock.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ClockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.clock.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ClockQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.clock.get({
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

export function getV2EventsAdminActionsQueryKey(
  options?: Parameters<(typeof client.v2.events)['admin-actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/admin-actions', keyArgs] as const
}

export function getV2EventsAdminActionsQueryOptions(
  options?: Parameters<(typeof client.v2.events)['admin-actions']['get']>[0],
) {
  return {
    queryKey: getV2EventsAdminActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events['admin-actions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsAdminActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.events)['admin-actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.events)['admin-actions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.events)['admin-actions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.events)['admin-actions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EventsAdminActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.events)['admin-actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsAdminActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events['admin-actions'].get({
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

export function getV2EventsFundingStatusQueryKey(
  options?: Parameters<typeof client.v2.events.funding.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/funding/status', keyArgs] as const
}

export function getV2EventsFundingStatusQueryOptions(
  options?: Parameters<typeof client.v2.events.funding.status.get>[0],
) {
  return {
    queryKey: getV2EventsFundingStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.funding.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsFundingStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.events.funding.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.funding.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.events.funding.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.events.funding.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EventsFundingStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.funding.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsFundingStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.funding.status.get({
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

export function getV2EventsIposQueryKey(options?: Parameters<typeof client.v2.events.ipos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/ipos', keyArgs] as const
}

export function getV2EventsIposQueryOptions(
  options?: Parameters<typeof client.v2.events.ipos.get>[0],
) {
  return {
    queryKey: getV2EventsIposQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.ipos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsIpos<
  TData = Extract<Awaited<ReturnType<typeof client.v2.events.ipos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.ipos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.events.ipos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.events.ipos.get>>, { error: null }>['data'],
          ReturnType<typeof getV2EventsIposQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.ipos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsIposQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.ipos.get({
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

export function getV2EventsJournalsStatusQueryKey(
  options?: Parameters<typeof client.v2.events.journals.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/journals/status', keyArgs] as const
}

export function getV2EventsJournalsStatusQueryOptions(
  options?: Parameters<typeof client.v2.events.journals.status.get>[0],
) {
  return {
    queryKey: getV2EventsJournalsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.journals.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsJournalsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.events.journals.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.journals.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.events.journals.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.events.journals.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EventsJournalsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.journals.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsJournalsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.journals.status.get({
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

export function getV2EventsRebalancerQueryKey(
  options?: Parameters<typeof client.v2.events.rebalancer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/rebalancer', keyArgs] as const
}

export function getV2EventsRebalancerQueryOptions(
  options?: Parameters<typeof client.v2.events.rebalancer.get>[0],
) {
  return {
    queryKey: getV2EventsRebalancerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.rebalancer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsRebalancer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.events.rebalancer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.rebalancer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.events.rebalancer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.events.rebalancer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EventsRebalancerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.rebalancer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsRebalancerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.rebalancer.get({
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

export function getV2EventsSystemQueryKey(
  options?: Parameters<typeof client.v2.events.system.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/system', keyArgs] as const
}

export function getV2EventsSystemQueryOptions(
  options?: Parameters<typeof client.v2.events.system.get>[0],
) {
  return {
    queryKey: getV2EventsSystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsSystem<
  TData = Extract<Awaited<ReturnType<typeof client.v2.events.system.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.system.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.events.system.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.events.system.get>>, { error: null }>['data'],
          ReturnType<typeof getV2EventsSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.system.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsSystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.system.get({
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

export function getV2EventsTradesQueryKey(
  options?: Parameters<typeof client.v2.events.trades.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/events/trades', keyArgs] as const
}

export function getV2EventsTradesQueryOptions(
  options?: Parameters<typeof client.v2.events.trades.get>[0],
) {
  return {
    queryKey: getV2EventsTradesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.events.trades.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EventsTrades<
  TData = Extract<Awaited<ReturnType<typeof client.v2.events.trades.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.events.trades.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.events.trades.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.events.trades.get>>, { error: null }>['data'],
          ReturnType<typeof getV2EventsTradesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.events.trades.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EventsTradesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.events.trades.get({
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
