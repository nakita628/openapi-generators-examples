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

export function getAccountKey() {
  return ['account'] as const
}

export function getAccountVerifyKey() {
  return ['account-verify'] as const
}

export function getAutomationsKey() {
  return ['automations'] as const
}

export function getContactSuggestionsKey() {
  return ['contact-suggestions'] as const
}

export function getCountriesKey() {
  return ['countries'] as const
}

export function getDeliveryIssuesKey() {
  return ['delivery-issues'] as const
}

export function getEmailKey() {
  return ['email'] as const
}

export function getEmailCampaignsKey() {
  return ['email-campaigns'] as const
}

export function getFaxKey() {
  return ['fax'] as const
}

export function getForgotPasswordKey() {
  return ['forgot-password'] as const
}

export function getForgotUsernameKey() {
  return ['forgot-username'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getMmsKey() {
  return ['mms'] as const
}

export function getNumbersKey() {
  return ['numbers'] as const
}

export function getPostKey() {
  return ['post'] as const
}

export function getRechargeKey() {
  return ['recharge'] as const
}

export function getReferralKey() {
  return ['referral'] as const
}

export function getResellerKey() {
  return ['reseller'] as const
}

export function getSdkDownloadKey() {
  return ['sdk-download'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getSmsCampaignsKey() {
  return ['sms-campaigns'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getSubaccountsKey() {
  return ['subaccounts'] as const
}

export function getTimezonesKey() {
  return ['timezones'] as const
}

export function getVoiceKey() {
  return ['voice'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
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

export function getPutAccountMutationKey() {
  return ['account', '/account', 'PUT'] as const
}

export function getPutAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.put>[0]
      options?: Parameters<typeof client.account.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.put>[0]
            options?: Parameters<typeof client.account.put>[1]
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
  const mutationDefaults = getPutAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountMutationKey() {
  return ['account', '/account', 'POST'] as const
}

export function getPostAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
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
  const mutationDefaults = getPostAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountVerifySendMutationKey() {
  return ['account-verify', '/account-verify/send', 'PUT'] as const
}

export function getPutAccountVerifySendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account-verify']['send']['put']>[0]
      options?: Parameters<(typeof client)['account-verify']['send']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountVerifySendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-verify'].send.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountVerifySend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['account-verify']['send']['put']>[0]
            options?: Parameters<(typeof client)['account-verify']['send']['put']>[1]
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
  const mutationDefaults = getPutAccountVerifySendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountVerifyVerifyActivationTokenMutationKey() {
  return ['account-verify', '/account-verify/verify/{activation_token}', 'PUT'] as const
}

export function getPutAccountVerifyVerifyActivationTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['account-verify']['verify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountVerifyVerifyActivationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account-verify']
        .verify(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountVerifyVerifyActivationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['account-verify']['verify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[1]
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
  const mutationDefaults = getPutAccountVerifyVerifyActivationTokenMutationOptions<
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

export function getAccountUsageYearMonthTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.usage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.usage>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0]>,
) {
  return [
    'account',
    '/account/usage/{year}/{month}/{type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAccountUsageYearMonthTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.usage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.usage>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountUsageYearMonthTypeQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .usage(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountUsageYearMonthType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.account.usage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.usage>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountUsageYearMonthTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountUsageYearMonthTypeQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .usage(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationsEmailReceiptQueryKey() {
  return ['automations', '/automations/email/receipt'] as const
}

export function getAutomationsEmailReceiptQueryOptions(
  options?: Parameters<typeof client.automations.email.receipt.get>[0],
) {
  return {
    queryKey: getAutomationsEmailReceiptQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.email.receipt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsEmailReceipt<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.email.receipt.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsEmailReceiptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.email.receipt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsEmailReceiptQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.email.receipt.get({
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

export function getPostAutomationsEmailReceiptMutationKey() {
  return ['automations', '/automations/email/receipt', 'POST'] as const
}

export function getPostAutomationsEmailReceiptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.email.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.email.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.email.receipt.post>[0]
      options?: Parameters<typeof client.automations.email.receipt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsEmailReceiptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.email.receipt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsEmailReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.email.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.email.receipt.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.email.receipt.post>[0]
            options?: Parameters<typeof client.automations.email.receipt.post>[1]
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
  const mutationDefaults = getPostAutomationsEmailReceiptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsEmailReceiptRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>,
) {
  return ['automations', '/automations/email/receipt/{rule_id}', toValue(params)] as const
}

export function getAutomationsEmailReceiptRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.email.receipt>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsEmailReceiptRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.email
        .receipt(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsEmailReceiptRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsEmailReceiptRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.email.receipt>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsEmailReceiptRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.email
          .receipt(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsEmailReceiptRuleIdMutationKey() {
  return ['automations', '/automations/email/receipt/{rule_id}', 'PUT'] as const
}

export function getPutAutomationsEmailReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsEmailReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.email
        .receipt(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[1]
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
  const mutationDefaults = getPutAutomationsEmailReceiptRuleIdMutationOptions<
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

export function getDeleteAutomationsEmailReceiptRuleIdMutationKey() {
  return ['automations', '/automations/email/receipt/{rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsEmailReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsEmailReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.email
        .receipt(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.email.receipt>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsEmailReceiptRuleIdMutationOptions<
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

export function getAutomationsFaxInboundQueryKey() {
  return ['automations', '/automations/fax/inbound'] as const
}

export function getAutomationsFaxInboundQueryOptions(
  options?: Parameters<typeof client.automations.fax.inbound.get>[0],
) {
  return {
    queryKey: getAutomationsFaxInboundQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.fax.inbound.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsFaxInbound<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsFaxInboundQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.fax.inbound.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsFaxInboundQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.fax.inbound.get({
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

export function getPostAutomationsFaxInboundMutationKey() {
  return ['automations', '/automations/fax/inbound', 'POST'] as const
}

export function getPostAutomationsFaxInboundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.inbound.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.fax.inbound.post>[0]
      options?: Parameters<typeof client.automations.fax.inbound.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsFaxInboundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax.inbound.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsFaxInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.inbound.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.fax.inbound.post>[0]
            options?: Parameters<typeof client.automations.fax.inbound.post>[1]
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
  const mutationDefaults = getPostAutomationsFaxInboundMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsFaxInboundInboundRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>,
) {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', toValue(params)] as const
}

export function getAutomationsFaxInboundInboundRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsFaxInboundInboundRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.fax
        .inbound(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsFaxInboundInboundRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsFaxInboundInboundRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsFaxInboundInboundRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.fax
          .inbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsFaxInboundInboundRuleIdMutationKey() {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', 'PUT'] as const
}

export function getPutAutomationsFaxInboundInboundRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsFaxInboundInboundRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax
        .inbound(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[1]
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
  const mutationDefaults = getPutAutomationsFaxInboundInboundRuleIdMutationOptions<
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

export function getDeleteAutomationsFaxInboundInboundRuleIdMutationKey() {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsFaxInboundInboundRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsFaxInboundInboundRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax
        .inbound(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.inbound>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsFaxInboundInboundRuleIdMutationOptions<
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

export function getAutomationsFaxReceiptsQueryKey() {
  return ['automations', '/automations/fax/receipts'] as const
}

export function getAutomationsFaxReceiptsQueryOptions(
  options?: Parameters<typeof client.automations.fax.receipts.get>[0],
) {
  return {
    queryKey: getAutomationsFaxReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.fax.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsFaxReceipts<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsFaxReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.fax.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsFaxReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.fax.receipts.get({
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

export function getPostAutomationsFaxReceiptsMutationKey() {
  return ['automations', '/automations/fax/receipts', 'POST'] as const
}

export function getPostAutomationsFaxReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.fax.receipts.post>[0]
      options?: Parameters<typeof client.automations.fax.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsFaxReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.fax.receipts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.fax.receipts.post>[0]
            options?: Parameters<typeof client.automations.fax.receipts.post>[1]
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
  const mutationDefaults = getPostAutomationsFaxReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsFaxReceiptsRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>,
) {
  return ['automations', '/automations/fax/receipts/{rule_id}', toValue(params)] as const
}

export function getAutomationsFaxReceiptsRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsFaxReceiptsRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.fax
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsFaxReceiptsRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsFaxReceiptsRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsFaxReceiptsRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.fax
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsFaxReceiptsRuleIdMutationKey() {
  return ['automations', '/automations/fax/receipts/{rule_id}', 'PUT'] as const
}

export function getPutAutomationsFaxReceiptsRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsFaxReceiptsRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax
        .receipts(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[1]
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
  const mutationDefaults = getPutAutomationsFaxReceiptsRuleIdMutationOptions<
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

export function getDeleteAutomationsFaxReceiptsRuleIdMutationKey() {
  return ['automations', '/automations/fax/receipts/{rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsFaxReceiptsRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsFaxReceiptsRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.fax
        .receipts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.fax.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsFaxReceiptsRuleIdMutationOptions<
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

export function getAutomationsSmsInboundQueryKey() {
  return ['automations', '/automations/sms/inbound'] as const
}

export function getAutomationsSmsInboundQueryOptions(
  options?: Parameters<typeof client.automations.sms.inbound.get>[0],
) {
  return {
    queryKey: getAutomationsSmsInboundQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.sms.inbound.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsSmsInbound<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsSmsInboundQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.sms.inbound.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsSmsInboundQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.sms.inbound.get({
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

export function getPostAutomationsSmsInboundIndexMutationKey() {
  return ['automations', '/automations/sms/inbound/', 'POST'] as const
}

export function getPostAutomationsSmsInboundIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.inbound.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.sms.inbound.post>[0]
      options?: Parameters<typeof client.automations.sms.inbound.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsSmsInboundIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms.inbound.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsSmsInboundIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.inbound.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.sms.inbound.post>[0]
            options?: Parameters<typeof client.automations.sms.inbound.post>[1]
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
  const mutationDefaults = getPostAutomationsSmsInboundIndexMutationOptions<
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

export function getAutomationsSmsInboundInboundRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>,
) {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', toValue(params)] as const
}

export function getAutomationsSmsInboundInboundRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsSmsInboundInboundRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.sms
        .inbound(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsSmsInboundInboundRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsSmsInboundInboundRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsSmsInboundInboundRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.sms
          .inbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsSmsInboundInboundRuleIdMutationKey() {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', 'PUT'] as const
}

export function getPutAutomationsSmsInboundInboundRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsSmsInboundInboundRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms
        .inbound(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[1]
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
  const mutationDefaults = getPutAutomationsSmsInboundInboundRuleIdMutationOptions<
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

export function getDeleteAutomationsSmsInboundInboundRuleIdMutationKey() {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsSmsInboundInboundRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsSmsInboundInboundRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms
        .inbound(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.inbound>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsSmsInboundInboundRuleIdMutationOptions<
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

export function getAutomationsSmsReceiptsQueryKey() {
  return ['automations', '/automations/sms/receipts'] as const
}

export function getAutomationsSmsReceiptsQueryOptions(
  options?: Parameters<typeof client.automations.sms.receipts.get>[0],
) {
  return {
    queryKey: getAutomationsSmsReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.sms.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsSmsReceipts<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsSmsReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.sms.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsSmsReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.sms.receipts.get({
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

export function getPostAutomationsSmsReceiptsMutationKey() {
  return ['automations', '/automations/sms/receipts', 'POST'] as const
}

export function getPostAutomationsSmsReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.sms.receipts.post>[0]
      options?: Parameters<typeof client.automations.sms.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsSmsReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.sms.receipts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.sms.receipts.post>[0]
            options?: Parameters<typeof client.automations.sms.receipts.post>[1]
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
  const mutationDefaults = getPostAutomationsSmsReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsSmsReceiptsReceiptRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>,
) {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', toValue(params)] as const
}

export function getAutomationsSmsReceiptsReceiptRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsSmsReceiptsReceiptRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.sms
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsSmsReceiptsReceiptRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsSmsReceiptsReceiptRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsSmsReceiptsReceiptRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.sms
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsSmsReceiptsReceiptRuleIdMutationKey() {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', 'PUT'] as const
}

export function getPutAutomationsSmsReceiptsReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsSmsReceiptsReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms
        .receipts(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[1]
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
  const mutationDefaults = getPutAutomationsSmsReceiptsReceiptRuleIdMutationOptions<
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

export function getDeleteAutomationsSmsReceiptsReceiptRuleIdMutationKey() {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsSmsReceiptsReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsSmsReceiptsReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.sms
        .receipts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.sms.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsSmsReceiptsReceiptRuleIdMutationOptions<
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

export function getAutomationsVoiceReceiptsQueryKey() {
  return ['automations', '/automations/voice/receipts'] as const
}

export function getAutomationsVoiceReceiptsQueryOptions(
  options?: Parameters<typeof client.automations.voice.receipts.get>[0],
) {
  return {
    queryKey: getAutomationsVoiceReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.voice.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsVoiceReceipts<
  TData = Extract<
    Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsVoiceReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.voice.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationsVoiceReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.voice.receipts.get({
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

export function getPostAutomationsVoiceReceiptsMutationKey() {
  return ['automations', '/automations/voice/receipts', 'POST'] as const
}

export function getPostAutomationsVoiceReceiptsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automations.voice.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automations.voice.receipts.post>[0]
      options?: Parameters<typeof client.automations.voice.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsVoiceReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.voice.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationsVoiceReceipts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automations.voice.receipts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automations.voice.receipts.post>[0]
            options?: Parameters<typeof client.automations.voice.receipts.post>[1]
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
  const mutationDefaults = getPostAutomationsVoiceReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAutomationsVoiceReceiptsReceiptRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>,
) {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', toValue(params)] as const
}

export function getAutomationsVoiceReceiptsReceiptRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationsVoiceReceiptsReceiptRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automations.voice
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationsVoiceReceiptsReceiptRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationsVoiceReceiptsReceiptRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationsVoiceReceiptsReceiptRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automations.voice
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationsVoiceReceiptsReceiptRuleIdMutationKey() {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', 'PUT'] as const
}

export function getPutAutomationsVoiceReceiptsReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationsVoiceReceiptsReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.voice
        .receipts(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[1]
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
  const mutationDefaults = getPutAutomationsVoiceReceiptsReceiptRuleIdMutationOptions<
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

export function getDeleteAutomationsVoiceReceiptsReceiptRuleIdMutationKey() {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', 'DELETE'] as const
}

export function getDeleteAutomationsVoiceReceiptsReceiptRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsVoiceReceiptsReceiptRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.voice
        .receipts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automations.voice.receipts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[1]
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
  const mutationDefaults = getDeleteAutomationsVoiceReceiptsReceiptRuleIdMutationOptions<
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

export function getContactSuggestionsQueryKey() {
  return ['contact-suggestions', '/contact-suggestions'] as const
}

export function getContactSuggestionsQueryOptions(
  options?: Parameters<(typeof client)['contact-suggestions']['get']>[0],
) {
  return {
    queryKey: getContactSuggestionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-suggestions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactSuggestions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contact-suggestions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactSuggestionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-suggestions'].get({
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

export function getCountriesQueryKey() {
  return ['countries', '/countries'] as const
}

export function getCountriesQueryOptions(options?: Parameters<typeof client.countries.get>[0]) {
  return {
    queryKey: getCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountries<
  TData = Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.countries.get({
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

export function getDeliveryIssuesQueryKey() {
  return ['delivery-issues', '/delivery-issues'] as const
}

export function getDeliveryIssuesQueryOptions(
  options?: Parameters<(typeof client)['delivery-issues']['get']>[0],
) {
  return {
    queryKey: getDeliveryIssuesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['delivery-issues'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeliveryIssues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeliveryIssuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['delivery-issues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeliveryIssuesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['delivery-issues'].get({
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

export function getPostDeliveryIssuesMutationKey() {
  return ['delivery-issues', '/delivery-issues', 'POST'] as const
}

export function getPostDeliveryIssuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['delivery-issues']['post']>[0]
      options?: Parameters<(typeof client)['delivery-issues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeliveryIssuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delivery-issues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeliveryIssues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['delivery-issues']['post']>[0]
            options?: Parameters<(typeof client)['delivery-issues']['post']>[1]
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
  const mutationDefaults = getPostDeliveryIssuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailCampaignsQueryKey() {
  return ['email-campaigns', '/email-campaigns'] as const
}

export function getEmailCampaignsQueryOptions(
  options?: Parameters<(typeof client)['email-campaigns']['get']>[0],
) {
  return {
    queryKey: getEmailCampaignsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['email-campaigns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaigns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['email-campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailCampaignsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['email-campaigns'].get({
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

export function getPostEmailCampaignsPriceMutationKey() {
  return ['email-campaigns', '/email-campaigns/price', 'POST'] as const
}

export function getPostEmailCampaignsPriceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['email-campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client)['email-campaigns']['price']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-campaigns'].price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['email-campaigns']['price']['post']>[0]
            options?: Parameters<(typeof client)['email-campaigns']['price']['post']>[1]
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
  const mutationDefaults = getPostEmailCampaignsPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailCampaignsSendMutationKey() {
  return ['email-campaigns', '/email-campaigns/send', 'POST'] as const
}

export function getPostEmailCampaignsSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['email-campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client)['email-campaigns']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-campaigns'].send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['email-campaigns']['send']['post']>[0]
            options?: Parameters<(typeof client)['email-campaigns']['send']['post']>[1]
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
  const mutationDefaults = getPostEmailCampaignsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailCampaignsCampaignIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
) {
  return ['email-campaigns', '/email-campaigns/{campaign_id}/history', toValue(params)] as const
}

export function getEmailCampaignsCampaignIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailCampaignsCampaignIdHistoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['email-campaigns'](toValue(params)).history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaignsCampaignIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsCampaignIdHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailCampaignsCampaignIdHistoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['email-campaigns'](toValue(params)).history.get({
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

export function getEmailCampaignsEmailCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
) {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}', toValue(params)] as const
}

export function getEmailCampaignsEmailCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailCampaignsEmailCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['email-campaigns'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaignsEmailCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsEmailCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailCampaignsEmailCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['email-campaigns'](toValue(params)).get({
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

export function getPutEmailCampaignsEmailCampaignIdMutationKey() {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}', 'PUT'] as const
}

export function getPutEmailCampaignsEmailCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsEmailCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-campaigns'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailCampaignsEmailCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[1]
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
  const mutationDefaults = getPutEmailCampaignsEmailCampaignIdMutationOptions<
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

export function getPutEmailCampaignsEmailCampaignIdCancelMutationKey() {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}/cancel', 'PUT'] as const
}

export function getPutEmailCampaignsEmailCampaignIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsEmailCampaignIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['email-campaigns'](toValue(params)).cancel.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailCampaignsEmailCampaignIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['email-campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[1]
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
  const mutationDefaults = getPutEmailCampaignsEmailCampaignIdCancelMutationOptions<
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

export function getPutEmailAddressVerifyEmailAddressIdSendMutationKey() {
  return ['email', '/email/address-verify/{email_address_id}/send', 'PUT'] as const
}

export function getPutEmailAddressVerifyEmailAddressIdSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.email)['address-verify']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailAddressVerifyEmailAddressIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email['address-verify'](toValue(params)).send.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailAddressVerifyEmailAddressIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['address-verify']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.email)['address-verify']>['send']['put']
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
  const mutationDefaults = getPutEmailAddressVerifyEmailAddressIdSendMutationOptions<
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

export function getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenMutationKey() {
  return [
    'email',
    '/email/address-verify/{email_address_id}/verify/{activation_token}',
    'PUT',
  ] as const
}

export function getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['address-verify']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.email)['address-verify']>['verify']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email['address-verify'](toValue(params))
        .verify(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailAddressVerifyEmailAddressIdVerifyActivationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['address-verify']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.email)['address-verify']>['verify']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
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
    getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenMutationOptions<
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

export function getEmailAddressesQueryKey() {
  return ['email', '/email/addresses'] as const
}

export function getEmailAddressesQueryOptions(
  options?: Parameters<typeof client.email.addresses.get>[0],
) {
  return {
    queryKey: getEmailAddressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailAddressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email.addresses.get({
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

export function getPostEmailAddressesMutationKey() {
  return ['email', '/email/addresses', 'POST'] as const
}

export function getPostEmailAddressesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.addresses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.addresses.post>[0]
      options?: Parameters<typeof client.email.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.addresses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.addresses.post>[0]
            options?: Parameters<typeof client.email.addresses.post>[1]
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
  const mutationDefaults = getPostEmailAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailAddressesEmailAddressIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.email.addresses>[0]>,
) {
  return ['email', '/email/addresses/{email_address_id}', toValue(params)] as const
}

export function getEmailAddressesEmailAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.email.addresses>[0]>,
  options?: Parameters<ReturnType<typeof client.email.addresses>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailAddressesEmailAddressIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email
        .addresses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailAddressesEmailAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.email.addresses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailAddressesEmailAddressIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.email.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailAddressesEmailAddressIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email
          .addresses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteEmailAddressesEmailAddressIdMutationKey() {
  return ['email', '/email/addresses/{email_address_id}', 'DELETE'] as const
}

export function getDeleteEmailAddressesEmailAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.email.addresses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailAddressesEmailAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.addresses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.email.addresses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[1]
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
  const mutationDefaults = getDeleteEmailAddressesEmailAddressIdMutationOptions<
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

export function getEmailHistoryQueryKey() {
  return ['email', '/email/history'] as const
}

export function getEmailHistoryQueryOptions(
  options?: Parameters<typeof client.email.history.get>[0],
) {
  return {
    queryKey: getEmailHistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailHistory<
  TData = Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailHistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email.history.get({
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

export function getEmailMasterTemplatesQueryKey() {
  return ['email', '/email/master-templates'] as const
}

export function getEmailMasterTemplatesQueryOptions(
  options?: Parameters<(typeof client.email)['master-templates']['get']>[0],
) {
  return {
    queryKey: getEmailMasterTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email['master-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailMasterTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailMasterTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.email)['master-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailMasterTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email['master-templates'].get({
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

export function getEmailMasterTemplatesCategoriesQueryKey() {
  return ['email', '/email/master-templates-categories'] as const
}

export function getEmailMasterTemplatesCategoriesQueryOptions(
  options?: Parameters<(typeof client.email)['master-templates-categories']['get']>[0],
) {
  return {
    queryKey: getEmailMasterTemplatesCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email['master-templates-categories'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailMasterTemplatesCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailMasterTemplatesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.email)['master-templates-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailMasterTemplatesCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email['master-templates-categories'].get({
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

export function getEmailMasterTemplatesCategoriesCategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
) {
  return ['email', '/email/master-templates-categories/{category_id}', toValue(params)] as const
}

export function getEmailMasterTemplatesCategoriesCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
  options?: Parameters<ReturnType<(typeof client.email)['master-templates-categories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailMasterTemplatesCategoriesCategoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email['master-templates-categories'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailMasterTemplatesCategoriesCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailMasterTemplatesCategoriesCategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.email)['master-templates-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailMasterTemplatesCategoriesCategoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email['master-templates-categories'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
) {
  return [
    'email',
    '/email/master-templates-categories/{category_id}/master-templates',
    toValue(params),
  ] as const
}

export function getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email['master-templates-categories'](toValue(params))[
        'master-templates'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailMasterTemplatesCategoriesCategoryIdMasterTemplates<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates-categories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.email)['master-templates-categories']
                >['master-templates']['get']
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
                  (typeof client.email)['master-templates-categories']
                >['master-templates']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email['master-templates-categories'](toValue(params))[
          'master-templates'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEmailMasterTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates']>[0]>,
) {
  return ['email', '/email/master-templates/{template_id}', toValue(params)] as const
}

export function getEmailMasterTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates']>[0]>,
  options?: Parameters<ReturnType<(typeof client.email)['master-templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailMasterTemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email['master-templates'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailMasterTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['master-templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailMasterTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.email)['master-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailMasterTemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email['master-templates'](toValue(params)).get({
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

export function getPostEmailPriceMutationKey() {
  return ['email', '/email/price', 'POST'] as const
}

export function getPostEmailPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.price.post>[0]
      options?: Parameters<typeof client.email.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.email.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.price.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.price.post>[0]
            options?: Parameters<typeof client.email.price.post>[1]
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
  const mutationDefaults = getPostEmailPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailReceiptsMutationKey() {
  return ['email', '/email/receipts', 'POST'] as const
}

export function getPostEmailReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.receipts.post>[0]
      options?: Parameters<typeof client.email.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.email.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.receipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.receipts.post>[0]
            options?: Parameters<typeof client.email.receipts.post>[1]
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
  const mutationDefaults = getPostEmailReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailSendMutationKey() {
  return ['email', '/email/send', 'POST'] as const
}

export function getPostEmailSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.send.post>[0]
      options?: Parameters<typeof client.email.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.email.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.send.post>[0]
            options?: Parameters<typeof client.email.send.post>[1]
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
  const mutationDefaults = getPostEmailSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailTemplatesQueryKey() {
  return ['email', '/email/templates'] as const
}

export function getEmailTemplatesQueryOptions(
  options?: Parameters<typeof client.email.templates.get>[0],
) {
  return {
    queryKey: getEmailTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.email.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email.templates.get({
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

export function getPostEmailTemplatesMutationKey() {
  return ['email', '/email/templates', 'POST'] as const
}

export function getPostEmailTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.templates.post>[0]
      options?: Parameters<typeof client.email.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.templates.post>[0]
            options?: Parameters<typeof client.email.templates.post>[1]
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
  const mutationDefaults = getPostEmailTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailTemplatesImagesTemplateIdMutationKey() {
  return ['email', '/email/templates-images/{template_id}', 'POST'] as const
}

export function getPostEmailTemplatesImagesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.email)['templates-images']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailTemplatesImagesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email['templates-images'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailTemplatesImagesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.email)['templates-images']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[1]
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
  const mutationDefaults = getPostEmailTemplatesImagesTemplateIdMutationOptions<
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

export function getEmailTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>,
) {
  return ['email', '/email/templates/{template_id}', toValue(params)] as const
}

export function getEmailTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.email.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailTemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.email
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.email.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailTemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.email
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEmailTemplatesTemplateIdMutationKey() {
  return ['email', '/email/templates/{template_id}', 'PUT'] as const
}

export function getPutEmailTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.email.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.email.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.email.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.email.templates>['put']>[1]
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
  const mutationDefaults = getPutEmailTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEmailTemplatesTemplateIdMutationKey() {
  return ['email', '/email/templates/{template_id}', 'DELETE'] as const
}

export function getDeleteEmailTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.email.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.email.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.email.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.email.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.email.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteEmailTemplatesTemplateIdMutationOptions<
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

export function getPostFaxPriceMutationKey() {
  return ['fax', '/fax/price', 'POST'] as const
}

export function getPostFaxPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax.price.post>[0]
      options?: Parameters<typeof client.fax.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fax.price.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fax.price.post>[0]
            options?: Parameters<typeof client.fax.price.post>[1]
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
  const mutationDefaults = getPostFaxPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxReceiptsQueryKey() {
  return ['fax', '/fax/receipts'] as const
}

export function getFaxReceiptsQueryOptions(
  options?: Parameters<typeof client.fax.receipts.get>[0],
) {
  return {
    queryKey: getFaxReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fax.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFaxReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getFaxReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.fax.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFaxReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fax.receipts.get({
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

export function getPostFaxReceiptsMutationKey() {
  return ['fax', '/fax/receipts', 'POST'] as const
}

export function getPostFaxReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax.receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax.receipts.post>[0]
      options?: Parameters<typeof client.fax.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fax.receipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fax.receipts.post>[0]
            options?: Parameters<typeof client.fax.receipts.post>[1]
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
  const mutationDefaults = getPostFaxReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFaxReceiptsReadMutationKey() {
  return ['fax', '/fax/receipts-read', 'PUT'] as const
}

export function getPutFaxReceiptsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.fax)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.fax)['receipts-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFaxReceiptsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax['receipts-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFaxReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.fax)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.fax)['receipts-read']['put']>[1]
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
  const mutationDefaults = getPutFaxReceiptsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFaxReceiptsMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fax.receipts>[0]>,
) {
  return ['fax', '/fax/receipts/{message_id}', toValue(params)] as const
}

export function getFaxReceiptsMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fax.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.fax.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getFaxReceiptsMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.fax
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFaxReceiptsMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fax.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFaxReceiptsMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fax.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFaxReceiptsMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.fax
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFaxSendMutationKey() {
  return ['fax', '/fax/send', 'POST'] as const
}

export function getPostFaxSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.fax.send.post>[0]
      options?: Parameters<typeof client.fax.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFaxSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.fax.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFaxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.fax.send.post>[0]
            options?: Parameters<typeof client.fax.send.post>[1]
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
  const mutationDefaults = getPostFaxSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutForgotPasswordMutationKey() {
  return ['forgot-password', '/forgot-password', 'PUT'] as const
}

export function getPutForgotPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-password']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['forgot-password']['put']>[0]
      options?: Parameters<(typeof client)['forgot-password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['forgot-password'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutForgotPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-password']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['forgot-password']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['forgot-password']['put']>[0]
            options?: Parameters<(typeof client)['forgot-password']['put']>[1]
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
  const mutationDefaults = getPutForgotPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutForgotPasswordVerifyMutationKey() {
  return ['forgot-password', '/forgot-password/verify', 'PUT'] as const
}

export function getPutForgotPasswordVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['forgot-password']['verify']['put']>[0]
      options?: Parameters<(typeof client)['forgot-password']['verify']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutForgotPasswordVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['forgot-password'].verify.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutForgotPasswordVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['forgot-password']['verify']['put']>[0]
            options?: Parameters<(typeof client)['forgot-password']['verify']['put']>[1]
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
  const mutationDefaults = getPutForgotPasswordVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutForgotUsernameMutationKey() {
  return ['forgot-username', '/forgot-username', 'PUT'] as const
}

export function getPutForgotUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-username']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-username']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['forgot-username']['put']>[0]
      options?: Parameters<(typeof client)['forgot-username']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutForgotUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['forgot-username'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutForgotUsername<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-username']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['forgot-username']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['forgot-username']['put']>[0]
            options?: Parameters<(typeof client)['forgot-username']['put']>[1]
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
  const mutationDefaults = getPutForgotUsernameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsQueryKey() {
  return ['lists', '/lists'] as const
}

export function getListsQueryOptions(options?: Parameters<typeof client.lists.get>[0]) {
  return {
    queryKey: getListsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLists<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists.get({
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

export function getPostListsMutationKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function getPostListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lists.post>[0]
      options?: Parameters<typeof client.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lists.post>[0]
            options?: Parameters<typeof client.lists.post>[1]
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
  const mutationDefaults = getPostListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutListsFromListIdContactsContactIdToListIdMutationKey() {
  return ['lists', '/lists/{from_list_id}/contacts/{contact_id}/{to_list_id}', 'PUT'] as const
}

export function getPutListsFromListIdContactsContactIdToListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsFromListIdContactsContactIdToListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        .contacts(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsFromListIdContactsContactIdToListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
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
  const mutationDefaults = getPutListsFromListIdContactsContactIdToListIdMutationOptions<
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

export function getListsListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{list_id}', toValue(params)] as const
}

export function getListsListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsListIdMutationKey() {
  return ['lists', '/lists/{list_id}', 'PUT'] as const
}

export function getPutListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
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
  const mutationDefaults = getPutListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteListsListIdMutationKey() {
  return ['lists', '/lists/{list_id}', 'DELETE'] as const
}

export function getDeleteListsListIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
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
  const mutationDefaults = getDeleteListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getListsListIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{list_id}/contacts', toValue(params)] as const
}

export function getListsListIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdContactsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdContactsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostListsListIdContactsMutationKey() {
  return ['lists', '/lists/{list_id}/contacts', 'POST'] as const
}

export function getPostListsListIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsListIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[1]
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
  const mutationDefaults = getPostListsListIdContactsMutationOptions<TError, TOnMutateResult>(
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

export function getListsListIdContactsContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
) {
  return [
    'lists',
    '/lists/{list_id}/contacts/{contact_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getListsListIdContactsContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdContactsContactIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .contacts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListIdContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdContactsContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdContactsContactIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .contacts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsListIdContactsContactIdMutationKey() {
  return ['lists', '/lists/{list_id}/contacts/{contact_id}', 'PUT'] as const
}

export function getPutListsListIdContactsContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        .contacts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[1]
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
  const mutationDefaults = getPutListsListIdContactsContactIdMutationOptions<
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

export function getDeleteListsListIdContactsContactIdMutationKey() {
  return ['lists', '/lists/{list_id}/contacts/{contact_id}', 'DELETE'] as const
}

export function getDeleteListsListIdContactsContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteListsListIdContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        .contacts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']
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
  const mutationDefaults = getDeleteListsListIdContactsContactIdMutationOptions<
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

export function getPostListsListIdImportMutationKey() {
  return ['lists', '/lists/{list_id}/import', 'POST'] as const
}

export function getPostListsListIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsListIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lists(toValue(params)).import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsListIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['import']['post']>[1]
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
  const mutationDefaults = getPostListsListIdImportMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostListsListIdImportCsvPreviewMutationKey() {
  return ['lists', '/lists/{list_id}/import-csv-preview', 'POST'] as const
}

export function getPostListsListIdImportCsvPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListsListIdImportCsvPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        ['import-csv-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListsListIdImportCsvPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[1]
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
  const mutationDefaults = getPostListsListIdImportCsvPreviewMutationOptions<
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

export function getListsListIdImportFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{list_id}/import-fields', toValue(params)] as const
}

export function getListsListIdImportFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['import-fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsListIdImportFieldsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        ['import-fields'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsListIdImportFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsListIdImportFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['import-fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsListIdImportFieldsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          ['import-fields'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutListsListIdRemoveDuplicatesMutationKey() {
  return ['lists', '/lists/{list_id}/remove-duplicates', 'PUT'] as const
}

export function getPutListsListIdRemoveDuplicatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdRemoveDuplicatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        ['remove-duplicates'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListIdRemoveDuplicates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[1]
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
  const mutationDefaults = getPutListsListIdRemoveDuplicatesMutationOptions<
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

export function getPutListsListIdRemoveOptedOutContactsOptOutListIdMutationKey() {
  return ['lists', '/lists/{list_id}/remove-opted-out-contacts/{opt_out_list_id}', 'PUT'] as const
}

export function getPutListsListIdRemoveOptedOutContactsOptOutListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.lists>['remove-opted-out-contacts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutListsListIdRemoveOptedOutContactsOptOutListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .lists(toValue(params))
        ['remove-opted-out-contacts'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutListsListIdRemoveOptedOutContactsOptOutListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.lists>['remove-opted-out-contacts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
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
  const mutationDefaults = getPutListsListIdRemoveOptedOutContactsOptOutListIdMutationOptions<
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

export function getPutMmsCancelAllMutationKey() {
  return ['mms', '/mms/cancel-all', 'PUT'] as const
}

export function getPutMmsCancelAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client.mms)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.mms)['cancel-all']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMmsCancelAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mms['cancel-all'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMmsCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.mms)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.mms)['cancel-all']['put']>[1]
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
  const mutationDefaults = getPutMmsCancelAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMmsPriceMutationKey() {
  return ['mms', '/mms/price', 'POST'] as const
}

export function getPostMmsPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mms.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mms.price.post>[0]
      options?: Parameters<typeof client.mms.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mms.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMmsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mms.price.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mms.price.post>[0]
            options?: Parameters<typeof client.mms.price.post>[1]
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
  const mutationDefaults = getPostMmsPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMmsReceiptsQueryKey() {
  return ['mms', '/mms/receipts'] as const
}

export function getMmsReceiptsQueryOptions(
  options?: Parameters<typeof client.mms.receipts.get>[0],
) {
  return {
    queryKey: getMmsReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mms.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMmsReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mms.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getMmsReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mms.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMmsReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mms.receipts.get({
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

export function getPutMmsReceiptsReadMutationKey() {
  return ['mms', '/mms/receipts-read', 'PUT'] as const
}

export function getPutMmsReceiptsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.mms)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.mms)['receipts-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMmsReceiptsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mms['receipts-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMmsReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.mms)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.mms)['receipts-read']['put']>[1]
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
  const mutationDefaults = getPutMmsReceiptsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMmsReceiptsMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mms.receipts>[0]>,
) {
  return ['mms', '/mms/receipts/{message_id}', toValue(params)] as const
}

export function getMmsReceiptsMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mms.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.mms.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getMmsReceiptsMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mms
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMmsReceiptsMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mms.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMmsReceiptsMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mms.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMmsReceiptsMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mms
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMmsSendMutationKey() {
  return ['mms', '/mms/send', 'POST'] as const
}

export function getPostMmsSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mms.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mms.send.post>[0]
      options?: Parameters<typeof client.mms.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMmsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mms.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMmsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mms.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mms.send.post>[0]
            options?: Parameters<typeof client.mms.send.post>[1]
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
  const mutationDefaults = getPostMmsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMmsMessageIdCancelMutationKey() {
  return ['mms', '/mms/{message_id}/cancel', 'PUT'] as const
}

export function getPutMmsMessageIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMmsMessageIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mms(toValue(params)).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMmsMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[1]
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
  const mutationDefaults = getPutMmsMessageIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNumbersQueryKey() {
  return ['numbers', '/numbers'] as const
}

export function getNumbersQueryOptions(options?: Parameters<typeof client.numbers.get>[0]) {
  return {
    queryKey: getNumbersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
          ReturnType<typeof getNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNumbersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.numbers.get({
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

export function getPostNumbersBuyDedicatedNumberMutationKey() {
  return ['numbers', '/numbers/buy/{dedicated_number}', 'POST'] as const
}

export function getPostNumbersBuyDedicatedNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.numbers.buy>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[0]
      options?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNumbersBuyDedicatedNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.numbers.buy(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNumbersBuyDedicatedNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.numbers.buy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[1]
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
  const mutationDefaults = getPostNumbersBuyDedicatedNumberMutationOptions<TError, TOnMutateResult>(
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

export function getPostDirectMailCampaignsQueryKey() {
  return ['post', '/post/direct-mail/campaigns'] as const
}

export function getPostDirectMailCampaignsQueryOptions(
  options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['get']>[0],
) {
  return {
    queryKey: getPostDirectMailCampaignsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.post['direct-mail'].campaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostDirectMailCampaigns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostDirectMailCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostDirectMailCampaignsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.post['direct-mail'].campaigns.get({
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

export function getPostPostDirectMailCampaignsPriceMutationKey() {
  return ['post', '/post/direct-mail/campaigns/price', 'POST'] as const
}

export function getPostPostDirectMailCampaignsPriceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostDirectMailCampaignsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post['direct-mail'].campaigns.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostDirectMailCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[0]
            options?: Parameters<
              (typeof client.post)['direct-mail']['campaigns']['price']['post']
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
  const mutationDefaults = getPostPostDirectMailCampaignsPriceMutationOptions<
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

export function getPostPostDirectMailCampaignsSendMutationKey() {
  return ['post', '/post/direct-mail/campaigns/send', 'POST'] as const
}

export function getPostPostDirectMailCampaignsSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostDirectMailCampaignsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post['direct-mail'].campaigns.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostDirectMailCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[0]
            options?: Parameters<
              (typeof client.post)['direct-mail']['campaigns']['send']['post']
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
  const mutationDefaults = getPostPostDirectMailCampaignsSendMutationOptions<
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

export function getPostPostLettersDetectAddressMutationKey() {
  return ['post', '/post/letters/detect-address', 'POST'] as const
}

export function getPostPostLettersDetectAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.post.letters)['detect-address']['post']>[0]
      options?: Parameters<(typeof client.post.letters)['detect-address']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostLettersDetectAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.letters['detect-address'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostLettersDetectAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.post.letters)['detect-address']['post']>[0]
            options?: Parameters<(typeof client.post.letters)['detect-address']['post']>[1]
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
  const mutationDefaults = getPostPostLettersDetectAddressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLettersHistoryQueryKey() {
  return ['post', '/post/letters/history'] as const
}

export function getPostLettersHistoryQueryOptions(
  options?: Parameters<typeof client.post.letters.history.get>[0],
) {
  return {
    queryKey: getPostLettersHistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.post.letters.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostLettersHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.post.letters.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.letters.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.post.letters.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostLettersHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.post.letters.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostLettersHistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.post.letters.history.get({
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

export function getPostPostLettersPriceMutationKey() {
  return ['post', '/post/letters/price', 'POST'] as const
}

export function getPostPostLettersPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.letters.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.post.letters.price.post>[0]
      options?: Parameters<typeof client.post.letters.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostLettersPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.letters.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostLettersPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.letters.price.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.post.letters.price.post>[0]
            options?: Parameters<typeof client.post.letters.price.post>[1]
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
  const mutationDefaults = getPostPostLettersPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostLettersSendMutationKey() {
  return ['post', '/post/letters/send', 'POST'] as const
}

export function getPostPostLettersSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.letters.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.post.letters.send.post>[0]
      options?: Parameters<typeof client.post.letters.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostLettersSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.letters.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostLettersSend<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.letters.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.post.letters.send.post>[0]
            options?: Parameters<typeof client.post.letters.send.post>[1]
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
  const mutationDefaults = getPostPostLettersSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostcardsHistoryQueryKey() {
  return ['post', '/post/postcards/history'] as const
}

export function getPostPostcardsHistoryQueryOptions(
  options?: Parameters<typeof client.post.postcards.history.get>[0],
) {
  return {
    queryKey: getPostPostcardsHistoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.post.postcards.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostPostcardsHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.post.postcards.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.postcards.history.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.post.postcards.history.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostPostcardsHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.post.postcards.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostPostcardsHistoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.post.postcards.history.get({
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

export function getPostPostPostcardsPriceMutationKey() {
  return ['post', '/post/postcards/price', 'POST'] as const
}

export function getPostPostPostcardsPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.postcards.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.post.postcards.price.post>[0]
      options?: Parameters<typeof client.post.postcards.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostPostcardsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.postcards.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostPostcardsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.postcards.price.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.post.postcards.price.post>[0]
            options?: Parameters<typeof client.post.postcards.price.post>[1]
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
  const mutationDefaults = getPostPostPostcardsPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostPostcardsSendMutationKey() {
  return ['post', '/post/postcards/send', 'POST'] as const
}

export function getPostPostPostcardsSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post.postcards.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.post.postcards.send.post>[0]
      options?: Parameters<typeof client.post.postcards.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostPostcardsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post.postcards.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostPostcardsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.post.postcards.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.post.postcards.send.post>[0]
            options?: Parameters<typeof client.post.postcards.send.post>[1]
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
  const mutationDefaults = getPostPostPostcardsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReturnAddressesQueryKey() {
  return ['post', '/post/return-addresses'] as const
}

export function getPostReturnAddressesQueryOptions(
  options?: Parameters<(typeof client.post)['return-addresses']['get']>[0],
) {
  return {
    queryKey: getPostReturnAddressesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.post['return-addresses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostReturnAddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostReturnAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.post)['return-addresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPostReturnAddressesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.post['return-addresses'].get({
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

export function getPostPostReturnAddressesMutationKey() {
  return ['post', '/post/return-addresses', 'POST'] as const
}

export function getPostPostReturnAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.post)['return-addresses']['post']>[0]
      options?: Parameters<(typeof client.post)['return-addresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostReturnAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post['return-addresses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostReturnAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.post)['return-addresses']['post']>[0]
            options?: Parameters<(typeof client.post)['return-addresses']['post']>[1]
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
  const mutationDefaults = getPostPostReturnAddressesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReturnAddressesReturnAddressIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>,
) {
  return ['post', '/post/return-addresses/{return_address_id}', toValue(params)] as const
}

export function getPostReturnAddressesReturnAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>,
  options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPostReturnAddressesReturnAddressIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.post['return-addresses'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePostReturnAddressesReturnAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPostReturnAddressesReturnAddressIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPostReturnAddressesReturnAddressIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.post['return-addresses'](toValue(params)).get({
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

export function getPutPostReturnAddressesReturnAddressIdMutationKey() {
  return ['post', '/post/return-addresses/{return_address_id}', 'PUT'] as const
}

export function getPutPostReturnAddressesReturnAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostReturnAddressesReturnAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post['return-addresses'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutPostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[1]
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
  const mutationDefaults = getPutPostReturnAddressesReturnAddressIdMutationOptions<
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

export function getDeletePostReturnAddressesReturnAddressIdMutationKey() {
  return ['post', '/post/return-addresses/{return_address_id}', 'DELETE'] as const
}

export function getDeletePostReturnAddressesReturnAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePostReturnAddressesReturnAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post['return-addresses'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeletePostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.post)['return-addresses']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[1]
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
  const mutationDefaults = getDeletePostReturnAddressesReturnAddressIdMutationOptions<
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

export function getRechargeCreditCardQueryKey() {
  return ['recharge', '/recharge/credit-card'] as const
}

export function getRechargeCreditCardQueryOptions(
  options?: Parameters<(typeof client.recharge)['credit-card']['get']>[0],
) {
  return {
    queryKey: getRechargeCreditCardQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recharge['credit-card'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRechargeCreditCard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRechargeCreditCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.recharge)['credit-card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRechargeCreditCardQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recharge['credit-card'].get({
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

export function getPutRechargeCreditCardMutationKey() {
  return ['recharge', '/recharge/credit-card', 'PUT'] as const
}

export function getPutRechargeCreditCardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.recharge)['credit-card']['put']>[0]
      options?: Parameters<(typeof client.recharge)['credit-card']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRechargeCreditCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recharge['credit-card'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRechargeCreditCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.recharge)['credit-card']['put']>[0]
            options?: Parameters<(typeof client.recharge)['credit-card']['put']>[1]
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
  const mutationDefaults = getPutRechargeCreditCardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRechargePurchasePackageIdMutationKey() {
  return ['recharge', '/recharge/purchase/{package_id}', 'PUT'] as const
}

export function getPutRechargePurchasePackageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recharge.purchase>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[0]
      options?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRechargePurchasePackageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recharge.purchase(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRechargePurchasePackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recharge.purchase>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[1]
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
  const mutationDefaults = getPutRechargePurchasePackageIdMutationOptions<TError, TOnMutateResult>(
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

export function getRechargeTransactionsQueryKey() {
  return ['recharge', '/recharge/transactions'] as const
}

export function getRechargeTransactionsQueryOptions(
  options?: Parameters<typeof client.recharge.transactions.get>[0],
) {
  return {
    queryKey: getRechargeTransactionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recharge.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRechargeTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recharge.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recharge.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recharge.transactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recharge.transactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRechargeTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recharge.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRechargeTransactionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recharge.transactions.get({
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

export function getRechargeTransactionsTransactionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recharge.transactions>[0]>,
) {
  return ['recharge', '/recharge/transactions/{transaction_id}', toValue(params)] as const
}

export function getRechargeTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recharge.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.recharge.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getRechargeTransactionsTransactionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recharge
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRechargeTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.recharge.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRechargeTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recharge.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRechargeTransactionsTransactionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recharge
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReferralAccountsQueryKey() {
  return ['referral', '/referral/accounts'] as const
}

export function getReferralAccountsQueryOptions(
  options?: Parameters<typeof client.referral.accounts.get>[0],
) {
  return {
    queryKey: getReferralAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.referral.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReferralAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.referral.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.referral.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.referral.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.referral.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferralAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.referral.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReferralAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.referral.accounts.get({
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

export function getResellerQueryKey() {
  return ['reseller', '/reseller'] as const
}

export function getResellerQueryOptions(options?: Parameters<typeof client.reseller.get>[0]) {
  return {
    queryKey: getResellerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reseller.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReseller<
  TData = Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
          ReturnType<typeof getResellerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reseller.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResellerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reseller.get({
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

export function getPutResellerMutationKey() {
  return ['reseller', '/reseller', 'PUT'] as const
}

export function getPutResellerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reseller.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reseller.put>[0]
      options?: Parameters<typeof client.reseller.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reseller.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReseller<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reseller.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reseller.put>[0]
            options?: Parameters<typeof client.reseller.put>[1]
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
  const mutationDefaults = getPutResellerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResellerAccountsQueryKey() {
  return ['reseller', '/reseller/accounts'] as const
}

export function getResellerAccountsQueryOptions(
  options?: Parameters<typeof client.reseller.accounts.get>[0],
) {
  return {
    queryKey: getResellerAccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reseller.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useResellerAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.reseller.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reseller.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reseller.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResellerAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reseller.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResellerAccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reseller.accounts.get({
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

export function getPostResellerAccountsMutationKey() {
  return ['reseller', '/reseller/accounts', 'POST'] as const
}

export function getPostResellerAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reseller.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reseller.accounts.post>[0]
      options?: Parameters<typeof client.reseller.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResellerAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reseller.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResellerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reseller.accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reseller.accounts.post>[0]
            options?: Parameters<typeof client.reseller.accounts.post>[1]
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
  const mutationDefaults = getPostResellerAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResellerAccountsPublicMutationKey() {
  return ['reseller', '/reseller/accounts-public', 'POST'] as const
}

export function getPostResellerAccountsPublicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.reseller)['accounts-public']['post']>[0]
      options?: Parameters<(typeof client.reseller)['accounts-public']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResellerAccountsPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reseller['accounts-public'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResellerAccountsPublic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.reseller)['accounts-public']['post']>[0]
            options?: Parameters<(typeof client.reseller)['accounts-public']['post']>[1]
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
  const mutationDefaults = getPostResellerAccountsPublicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResellerAccountsClientUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller.accounts>[0]>,
) {
  return ['reseller', '/reseller/accounts/{client_user_id}', toValue(params)] as const
}

export function getResellerAccountsClientUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.reseller.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getResellerAccountsClientUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reseller
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useResellerAccountsClientUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResellerAccountsClientUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reseller.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getResellerAccountsClientUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reseller
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutResellerAccountsClientUserIdMutationKey() {
  return ['reseller', '/reseller/accounts/{client_user_id}', 'PUT'] as const
}

export function getPutResellerAccountsClientUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reseller.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResellerAccountsClientUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reseller.accounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutResellerAccountsClientUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[1]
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
  const mutationDefaults = getPutResellerAccountsClientUserIdMutationOptions<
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

export function getPutResellerTransferCreditMutationKey() {
  return ['reseller', '/reseller/transfer-credit', 'PUT'] as const
}

export function getPutResellerTransferCreditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.reseller)['transfer-credit']['put']>[0]
      options?: Parameters<(typeof client.reseller)['transfer-credit']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutResellerTransferCreditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reseller['transfer-credit'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutResellerTransferCredit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.reseller)['transfer-credit']['put']>[0]
            options?: Parameters<(typeof client.reseller)['transfer-credit']['put']>[1]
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
  const mutationDefaults = getPutResellerTransferCreditMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResellerSubdomainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller>[0]>,
) {
  return ['reseller', '/reseller/{subdomain}', toValue(params)] as const
}

export function getResellerSubdomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller>[0]>,
  options?: Parameters<ReturnType<typeof client.reseller>['get']>[0],
) {
  return {
    queryKey: computed(() => getResellerSubdomainQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reseller(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useResellerSubdomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reseller>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getResellerSubdomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reseller>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getResellerSubdomainQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reseller(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSdkDownloadTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sdk-download']>[0]>,
) {
  return ['sdk-download', '/sdk-download/{type}', toValue(params)] as const
}

export function getSdkDownloadTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sdk-download']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sdk-download']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSdkDownloadTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sdk-download'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSdkDownloadType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sdk-download']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSdkDownloadTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sdk-download']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSdkDownloadTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sdk-download'](toValue(params)).get({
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

export function getSmsCampaignsQueryKey() {
  return ['sms-campaigns', '/sms-campaigns'] as const
}

export function getSmsCampaignsQueryOptions(
  options?: Parameters<(typeof client)['sms-campaigns']['get']>[0],
) {
  return {
    queryKey: getSmsCampaignsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sms-campaigns'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaigns<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['sms-campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsCampaignsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sms-campaigns'].get({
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

export function getPostSmsCampaignsPriceMutationKey() {
  return ['sms-campaigns', '/sms-campaigns/price', 'POST'] as const
}

export function getPostSmsCampaignsPriceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['sms-campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client)['sms-campaigns']['price']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sms-campaigns'].price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['sms-campaigns']['price']['post']>[0]
            options?: Parameters<(typeof client)['sms-campaigns']['price']['post']>[1]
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
  const mutationDefaults = getPostSmsCampaignsPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSmsCampaignsSendMutationKey() {
  return ['sms-campaigns', '/sms-campaigns/send', 'POST'] as const
}

export function getPostSmsCampaignsSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['sms-campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client)['sms-campaigns']['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sms-campaigns'].send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['sms-campaigns']['send']['post']>[0]
            options?: Parameters<(typeof client)['sms-campaigns']['send']['post']>[1]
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
  const mutationDefaults = getPostSmsCampaignsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsCampaignsCampaignIdLinkStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
) {
  return ['sms-campaigns', '/sms-campaigns/{campaign_id}/link-statistics', toValue(params)] as const
}

export function getSmsCampaignsCampaignIdLinkStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsCampaignsCampaignIdLinkStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sms-campaigns'](toValue(params))['link-statistics'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaignsCampaignIdLinkStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsCampaignsCampaignIdLinkStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsCampaignsCampaignIdLinkStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sms-campaigns'](toValue(params))[
          'link-statistics'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSmsCampaignsCampaignIdLinkTrackingQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
) {
  return ['sms-campaigns', '/sms-campaigns/{campaign_id}/link-tracking', toValue(params)] as const
}

export function getSmsCampaignsCampaignIdLinkTrackingQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsCampaignsCampaignIdLinkTrackingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sms-campaigns'](toValue(params))['link-tracking'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaignsCampaignIdLinkTracking<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsCampaignsCampaignIdLinkTrackingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsCampaignsCampaignIdLinkTrackingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sms-campaigns'](toValue(params))['link-tracking'].get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSmsCampaignsSmsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
) {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}', toValue(params)] as const
}

export function getSmsCampaignsSmsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsCampaignsSmsCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['sms-campaigns'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaignsSmsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsCampaignsSmsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsCampaignsSmsCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['sms-campaigns'](toValue(params)).get({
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

export function getPutSmsCampaignsSmsCampaignIdMutationKey() {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}', 'PUT'] as const
}

export function getPutSmsCampaignsSmsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsSmsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sms-campaigns'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsCampaignsSmsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[1]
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
  const mutationDefaults = getPutSmsCampaignsSmsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutSmsCampaignsSmsCampaignIdCancelMutationKey() {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}/cancel', 'PUT'] as const
}

export function getPutSmsCampaignsSmsCampaignIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsSmsCampaignIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['sms-campaigns'](toValue(params)).cancel.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsCampaignsSmsCampaignIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['sms-campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[1]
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
  const mutationDefaults = getPutSmsCampaignsSmsCampaignIdCancelMutationOptions<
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

export function getPutSmsCancelAllMutationKey() {
  return ['sms', '/sms/cancel-all', 'PUT'] as const
}

export function getPutSmsCancelAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client.sms)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.sms)['cancel-all']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsCancelAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['cancel-all'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.sms)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.sms)['cancel-all']['put']>[1]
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
  const mutationDefaults = getPutSmsCancelAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsEmailSmsQueryKey() {
  return ['sms', '/sms/email-sms'] as const
}

export function getSmsEmailSmsQueryOptions(
  options?: Parameters<(typeof client.sms)['email-sms']['get']>[0],
) {
  return {
    queryKey: getSmsEmailSmsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms['email-sms'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsEmailSms<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsEmailSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sms)['email-sms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsEmailSmsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms['email-sms'].get({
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

export function getPostSmsEmailSmsMutationKey() {
  return ['sms', '/sms/email-sms', 'POST'] as const
}

export function getPostSmsEmailSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.sms)['email-sms']['post']>[0]
      options?: Parameters<(typeof client.sms)['email-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsEmailSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsEmailSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.sms)['email-sms']['post']>[0]
            options?: Parameters<(typeof client.sms)['email-sms']['post']>[1]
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
  const mutationDefaults = getPostSmsEmailSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsEmailSmsStrippedStringsQueryKey() {
  return ['sms', '/sms/email-sms-stripped-strings'] as const
}

export function getSmsEmailSmsStrippedStringsQueryOptions(
  options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['get']>[0],
) {
  return {
    queryKey: getSmsEmailSmsStrippedStringsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms['email-sms-stripped-strings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsEmailSmsStrippedStrings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsEmailSmsStrippedStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsEmailSmsStrippedStringsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms['email-sms-stripped-strings'].get({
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

export function getPostSmsEmailSmsStrippedStringsMutationKey() {
  return ['sms', '/sms/email-sms-stripped-strings', 'POST'] as const
}

export function getPostSmsEmailSmsStrippedStringsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[0]
      options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsEmailSmsStrippedStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms-stripped-strings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsEmailSmsStrippedStrings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[0]
            options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[1]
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
  const mutationDefaults = getPostSmsEmailSmsStrippedStringsMutationOptions<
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

export function getSmsEmailSmsStrippedStringsRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>,
) {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', toValue(params)] as const
}

export function getSmsEmailSmsStrippedStringsRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>,
  options?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsEmailSmsStrippedStringsRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms['email-sms-stripped-strings'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsEmailSmsStrippedStringsRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsEmailSmsStrippedStringsRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsEmailSmsStrippedStringsRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms['email-sms-stripped-strings'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSmsEmailSmsStrippedStringsRuleIdMutationKey() {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', 'PUT'] as const
}

export function getPutSmsEmailSmsStrippedStringsRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsEmailSmsStrippedStringsRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms-stripped-strings'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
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
  const mutationDefaults = getPutSmsEmailSmsStrippedStringsRuleIdMutationOptions<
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

export function getDeleteSmsEmailSmsStrippedStringsRuleIdMutationKey() {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', 'DELETE'] as const
}

export function getDeleteSmsEmailSmsStrippedStringsRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsEmailSmsStrippedStringsRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms-stripped-strings'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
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
  const mutationDefaults = getDeleteSmsEmailSmsStrippedStringsRuleIdMutationOptions<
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

export function getSmsEmailSmsEmailAddressIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>,
) {
  return ['sms', '/sms/email-sms/{email_address_id}', toValue(params)] as const
}

export function getSmsEmailSmsEmailAddressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>,
  options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsEmailSmsEmailAddressIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms['email-sms'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsEmailSmsEmailAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsEmailSmsEmailAddressIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsEmailSmsEmailAddressIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms['email-sms'](toValue(params)).get({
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

export function getPutSmsEmailSmsEmailAddressIdMutationKey() {
  return ['sms', '/sms/email-sms/{email_address_id}', 'PUT'] as const
}

export function getPutSmsEmailSmsEmailAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsEmailSmsEmailAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[1]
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
  const mutationDefaults = getPutSmsEmailSmsEmailAddressIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmsEmailSmsEmailAddressIdMutationKey() {
  return ['sms', '/sms/email-sms/{email_address_id}', 'DELETE'] as const
}

export function getDeleteSmsEmailSmsEmailAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsEmailSmsEmailAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['email-sms'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['email-sms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[1]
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
  const mutationDefaults = getDeleteSmsEmailSmsEmailAddressIdMutationOptions<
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

export function getSmsInboundQueryKey() {
  return ['sms', '/sms/inbound'] as const
}

export function getSmsInboundQueryOptions(options?: Parameters<typeof client.sms.inbound.get>[0]) {
  return {
    queryKey: getSmsInboundQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms.inbound.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsInbound<
  TData = Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
          ReturnType<typeof getSmsInboundQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.inbound.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsInboundQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms.inbound.get({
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

export function getPostSmsInboundMutationKey() {
  return ['sms', '/sms/inbound', 'POST'] as const
}

export function getPostSmsInboundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.inbound.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.inbound.post>[0]
      options?: Parameters<typeof client.sms.inbound.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsInboundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.inbound.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.inbound.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.inbound.post>[0]
            options?: Parameters<typeof client.sms.inbound.post>[1]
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
  const mutationDefaults = getPostSmsInboundMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSmsInboundReadMutationKey() {
  return ['sms', '/sms/inbound-read', 'PUT'] as const
}

export function getPutSmsInboundReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.sms)['inbound-read']['put']>[0]
      options?: Parameters<(typeof client.sms)['inbound-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsInboundReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['inbound-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsInboundRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.sms)['inbound-read']['put']>[0]
            options?: Parameters<(typeof client.sms)['inbound-read']['put']>[1]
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
  const mutationDefaults = getPutSmsInboundReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSmsInboundReadMessageIdMutationKey() {
  return ['sms', '/sms/inbound-read/{message_id}', 'PUT'] as const
}

export function getPutSmsInboundReadMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.sms)['inbound-read']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsInboundReadMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['inbound-read'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsInboundReadMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.sms)['inbound-read']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[1]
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
  const mutationDefaults = getPutSmsInboundReadMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getSmsInboundOutboundMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.inbound>[0]>,
) {
  return ['sms', '/sms/inbound/{outbound_message_id}', toValue(params)] as const
}

export function getSmsInboundOutboundMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.inbound>[0]>,
  options?: Parameters<ReturnType<typeof client.sms.inbound>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsInboundOutboundMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms
        .inbound(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmsInboundOutboundMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.inbound>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsInboundOutboundMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sms.inbound>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsInboundOutboundMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms
          .inbound(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSmsPriceMutationKey() {
  return ['sms', '/sms/price', 'POST'] as const
}

export function getPostSmsPriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.price.post>[0]
      options?: Parameters<typeof client.sms.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.price.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.price.post>[0]
            options?: Parameters<typeof client.sms.price.post>[1]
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
  const mutationDefaults = getPostSmsPriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsReceiptsQueryKey() {
  return ['sms', '/sms/receipts'] as const
}

export function getSmsReceiptsQueryOptions(
  options?: Parameters<typeof client.sms.receipts.get>[0],
) {
  return {
    queryKey: getSmsReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getSmsReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms.receipts.get({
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

export function getPostSmsReceiptsMutationKey() {
  return ['sms', '/sms/receipts', 'POST'] as const
}

export function getPostSmsReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.receipts.post>[0]
      options?: Parameters<typeof client.sms.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.receipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.receipts.post>[0]
            options?: Parameters<typeof client.sms.receipts.post>[1]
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
  const mutationDefaults = getPostSmsReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSmsReceiptsReadMutationKey() {
  return ['sms', '/sms/receipts-read', 'PUT'] as const
}

export function getPutSmsReceiptsReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.sms)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.sms)['receipts-read']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsReceiptsReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms['receipts-read'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.sms)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.sms)['receipts-read']['put']>[1]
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
  const mutationDefaults = getPutSmsReceiptsReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsReceiptsMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.receipts>[0]>,
) {
  return ['sms', '/sms/receipts/{message_id}', toValue(params)] as const
}

export function getSmsReceiptsMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.sms.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsReceiptsMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmsReceiptsMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsReceiptsMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sms.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsReceiptsMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSmsSendMutationKey() {
  return ['sms', '/sms/send', 'POST'] as const
}

export function getPostSmsSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.send.post>[0]
      options?: Parameters<typeof client.sms.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.send.post>[0]
            options?: Parameters<typeof client.sms.send.post>[1]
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
  const mutationDefaults = getPostSmsSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsTemplatesQueryKey() {
  return ['sms', '/sms/templates'] as const
}

export function getSmsTemplatesQueryOptions(
  options?: Parameters<typeof client.sms.templates.get>[0],
) {
  return {
    queryKey: getSmsTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getSmsTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms.templates.get({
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

export function getPostSmsTemplatesMutationKey() {
  return ['sms', '/sms/templates', 'POST'] as const
}

export function getPostSmsTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.templates.post>[0]
      options?: Parameters<typeof client.sms.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.templates.post>[0]
            options?: Parameters<typeof client.sms.templates.post>[1]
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
  const mutationDefaults = getPostSmsTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSmsTemplatesTemplateIdMutationKey() {
  return ['sms', '/sms/templates/{template_id}', 'PUT'] as const
}

export function getPutSmsTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sms.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sms.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sms.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sms.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sms.templates>['put']>[1]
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
  const mutationDefaults = getPutSmsTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmsTemplatesTemplateIdMutationKey() {
  return ['sms', '/sms/templates/{template_id}', 'DELETE'] as const
}

export function getDeleteSmsTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sms.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteSmsTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutSmsMessageIdCancelMutationKey() {
  return ['sms', '/sms/{message_id}/cancel', 'PUT'] as const
}

export function getPutSmsMessageIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsMessageIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms(toValue(params)).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[1]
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
  const mutationDefaults = getPutSmsMessageIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatisticsSmsQueryKey() {
  return ['statistics', '/statistics/sms'] as const
}

export function getStatisticsSmsQueryOptions(
  options?: Parameters<typeof client.statistics.sms.get>[0],
) {
  return {
    queryKey: getStatisticsSmsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.sms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatisticsSms<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.sms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
          ReturnType<typeof getStatisticsSmsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.sms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsSmsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.sms.get({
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

export function getStatisticsVoiceQueryKey() {
  return ['statistics', '/statistics/voice'] as const
}

export function getStatisticsVoiceQueryOptions(
  options?: Parameters<typeof client.statistics.voice.get>[0],
) {
  return {
    queryKey: getStatisticsVoiceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.voice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatisticsVoice<
  TData = Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.voice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
          ReturnType<typeof getStatisticsVoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.statistics.voice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsVoiceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.voice.get({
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

export function getSubaccountsQueryKey() {
  return ['subaccounts', '/subaccounts'] as const
}

export function getSubaccountsQueryOptions(options?: Parameters<typeof client.subaccounts.get>[0]) {
  return {
    queryKey: getSubaccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subaccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubaccounts<
  TData = Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
          ReturnType<typeof getSubaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subaccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubaccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subaccounts.get({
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

export function getPostSubaccountsMutationKey() {
  return ['subaccounts', '/subaccounts', 'POST'] as const
}

export function getPostSubaccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.post>[0]
      options?: Parameters<typeof client.subaccounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subaccounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.post>[0]
            options?: Parameters<typeof client.subaccounts.post>[1]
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
  const mutationDefaults = getPostSubaccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubaccountsSubaccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
) {
  return ['subaccounts', '/subaccounts/{subaccount_id}', toValue(params)] as const
}

export function getSubaccountsSubaccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.subaccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubaccountsSubaccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subaccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSubaccountsSubaccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubaccountsSubaccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subaccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSubaccountsSubaccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subaccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSubaccountsSubaccountIdMutationKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}', 'PUT'] as const
}

export function getPutSubaccountsSubaccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subaccounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subaccounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubaccountsSubaccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.subaccounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['put']>[1]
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
  const mutationDefaults = getPutSubaccountsSubaccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSubaccountsSubaccountIdMutationKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}', 'DELETE'] as const
}

export function getDeleteSubaccountsSubaccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubaccountsSubaccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[1]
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
  const mutationDefaults = getDeleteSubaccountsSubaccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutSubaccountsSubaccountIdRegenApiKeyMutationKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}/regen-api-key', 'PUT'] as const
}

export function getPutSubaccountsSubaccountIdRegenApiKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[0]
      options?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubaccountsSubaccountIdRegenApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .subaccounts(toValue(params))
        ['regen-api-key'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSubaccountsSubaccountIdRegenApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.subaccounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[1]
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
  const mutationDefaults = getPutSubaccountsSubaccountIdRegenApiKeyMutationOptions<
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

export function getTimezonesQueryKey() {
  return ['timezones', '/timezones'] as const
}

export function getTimezonesQueryOptions(options?: Parameters<typeof client.timezones.get>[0]) {
  return {
    queryKey: getTimezonesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timezones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimezones<
  TData = Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timezones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
          ReturnType<typeof getTimezonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timezones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimezonesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timezones.get({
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

export function getPutVoiceCancelAllMutationKey() {
  return ['voice', '/voice/cancel-all', 'PUT'] as const
}

export function getPutVoiceCancelAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.voice)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.voice)['cancel-all']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceCancelAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice['cancel-all'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.voice)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.voice)['cancel-all']['put']>[1]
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
  const mutationDefaults = getPutVoiceCancelAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVoiceLangQueryKey() {
  return ['voice', '/voice/lang'] as const
}

export function getVoiceLangQueryOptions(options?: Parameters<typeof client.voice.lang.get>[0]) {
  return {
    queryKey: getVoiceLangQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.voice.lang.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVoiceLang<
  TData = Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.voice.lang.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
          ReturnType<typeof getVoiceLangQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.voice.lang.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVoiceLangQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.voice.lang.get({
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

export function getPostVoicePriceMutationKey() {
  return ['voice', '/voice/price', 'POST'] as const
}

export function getPostVoicePriceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voice.price.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.voice.price.post>[0]
      options?: Parameters<typeof client.voice.price.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoicePriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice.price.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoicePrice<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.price.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voice.price.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.voice.price.post>[0]
            options?: Parameters<typeof client.voice.price.post>[1]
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
  const mutationDefaults = getPostVoicePriceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVoiceReceiptsQueryKey() {
  return ['voice', '/voice/receipts'] as const
}

export function getVoiceReceiptsQueryOptions(
  options?: Parameters<typeof client.voice.receipts.get>[0],
) {
  return {
    queryKey: getVoiceReceiptsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.voice.receipts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVoiceReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
          ReturnType<typeof getVoiceReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.voice.receipts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVoiceReceiptsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.voice.receipts.get({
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

export function getPostVoiceReceiptsMutationKey() {
  return ['voice', '/voice/receipts', 'POST'] as const
}

export function getPostVoiceReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voice.receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.voice.receipts.post>[0]
      options?: Parameters<typeof client.voice.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voice.receipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.voice.receipts.post>[0]
            options?: Parameters<typeof client.voice.receipts.post>[1]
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
  const mutationDefaults = getPostVoiceReceiptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVoiceReceiptsMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.voice.receipts>[0]>,
) {
  return ['voice', '/voice/receipts/{message_id}', toValue(params)] as const
}

export function getVoiceReceiptsMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.voice.receipts>[0]>,
  options?: Parameters<ReturnType<typeof client.voice.receipts>['get']>[0],
) {
  return {
    queryKey: computed(() => getVoiceReceiptsMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.voice
        .receipts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVoiceReceiptsMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.voice.receipts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVoiceReceiptsMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.voice.receipts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVoiceReceiptsMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.voice
          .receipts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVoiceSendMutationKey() {
  return ['voice', '/voice/send', 'POST'] as const
}

export function getPostVoiceSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voice.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.voice.send.post>[0]
      options?: Parameters<typeof client.voice.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVoiceSend<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voice.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.voice.send.post>[0]
            options?: Parameters<typeof client.voice.send.post>[1]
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
  const mutationDefaults = getPostVoiceSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVoiceMessageIdCancelMutationKey() {
  return ['voice', '/voice/{message_id}/cancel', 'PUT'] as const
}

export function getPutVoiceMessageIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.voice>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVoiceMessageIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice(toValue(params)).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVoiceMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.voice>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[1]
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
  const mutationDefaults = getPutVoiceMessageIdCancelMutationOptions<TError, TOnMutateResult>(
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
