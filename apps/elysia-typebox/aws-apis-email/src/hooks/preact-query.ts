import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getActionCloneReceiptRuleSetKey() {
  return ['#Action=CloneReceiptRuleSet'] as const
}

export function getActionCreateConfigurationSetKey() {
  return ['#Action=CreateConfigurationSet'] as const
}

export function getActionCreateConfigurationSetEventDestinationKey() {
  return ['#Action=CreateConfigurationSetEventDestination'] as const
}

export function getActionCreateConfigurationSetTrackingOptionsKey() {
  return ['#Action=CreateConfigurationSetTrackingOptions'] as const
}

export function getActionCreateCustomVerificationEmailTemplateKey() {
  return ['#Action=CreateCustomVerificationEmailTemplate'] as const
}

export function getActionCreateReceiptFilterKey() {
  return ['#Action=CreateReceiptFilter'] as const
}

export function getActionCreateReceiptRuleKey() {
  return ['#Action=CreateReceiptRule'] as const
}

export function getActionCreateReceiptRuleSetKey() {
  return ['#Action=CreateReceiptRuleSet'] as const
}

export function getActionCreateTemplateKey() {
  return ['#Action=CreateTemplate'] as const
}

export function getActionDeleteConfigurationSetKey() {
  return ['#Action=DeleteConfigurationSet'] as const
}

export function getActionDeleteConfigurationSetEventDestinationKey() {
  return ['#Action=DeleteConfigurationSetEventDestination'] as const
}

export function getActionDeleteConfigurationSetTrackingOptionsKey() {
  return ['#Action=DeleteConfigurationSetTrackingOptions'] as const
}

export function getActionDeleteCustomVerificationEmailTemplateKey() {
  return ['#Action=DeleteCustomVerificationEmailTemplate'] as const
}

export function getActionDeleteIdentityKey() {
  return ['#Action=DeleteIdentity'] as const
}

export function getActionDeleteIdentityPolicyKey() {
  return ['#Action=DeleteIdentityPolicy'] as const
}

export function getActionDeleteReceiptFilterKey() {
  return ['#Action=DeleteReceiptFilter'] as const
}

export function getActionDeleteReceiptRuleKey() {
  return ['#Action=DeleteReceiptRule'] as const
}

export function getActionDeleteReceiptRuleSetKey() {
  return ['#Action=DeleteReceiptRuleSet'] as const
}

export function getActionDeleteTemplateKey() {
  return ['#Action=DeleteTemplate'] as const
}

export function getActionDeleteVerifiedEmailAddressKey() {
  return ['#Action=DeleteVerifiedEmailAddress'] as const
}

export function getActionDescribeActiveReceiptRuleSetKey() {
  return ['#Action=DescribeActiveReceiptRuleSet'] as const
}

export function getActionDescribeConfigurationSetKey() {
  return ['#Action=DescribeConfigurationSet'] as const
}

export function getActionDescribeReceiptRuleKey() {
  return ['#Action=DescribeReceiptRule'] as const
}

export function getActionDescribeReceiptRuleSetKey() {
  return ['#Action=DescribeReceiptRuleSet'] as const
}

export function getActionGetAccountSendingEnabledKey() {
  return ['#Action=GetAccountSendingEnabled'] as const
}

export function getActionGetCustomVerificationEmailTemplateKey() {
  return ['#Action=GetCustomVerificationEmailTemplate'] as const
}

export function getActionGetIdentityDkimAttributesKey() {
  return ['#Action=GetIdentityDkimAttributes'] as const
}

export function getActionGetIdentityMailFromDomainAttributesKey() {
  return ['#Action=GetIdentityMailFromDomainAttributes'] as const
}

export function getActionGetIdentityNotificationAttributesKey() {
  return ['#Action=GetIdentityNotificationAttributes'] as const
}

export function getActionGetIdentityPoliciesKey() {
  return ['#Action=GetIdentityPolicies'] as const
}

export function getActionGetIdentityVerificationAttributesKey() {
  return ['#Action=GetIdentityVerificationAttributes'] as const
}

export function getActionGetSendQuotaKey() {
  return ['#Action=GetSendQuota'] as const
}

export function getActionGetSendStatisticsKey() {
  return ['#Action=GetSendStatistics'] as const
}

export function getActionGetTemplateKey() {
  return ['#Action=GetTemplate'] as const
}

export function getActionListConfigurationSetsKey() {
  return ['#Action=ListConfigurationSets'] as const
}

export function getActionListCustomVerificationEmailTemplatesKey() {
  return ['#Action=ListCustomVerificationEmailTemplates'] as const
}

export function getActionListIdentitiesKey() {
  return ['#Action=ListIdentities'] as const
}

export function getActionListIdentityPoliciesKey() {
  return ['#Action=ListIdentityPolicies'] as const
}

export function getActionListReceiptFiltersKey() {
  return ['#Action=ListReceiptFilters'] as const
}

export function getActionListReceiptRuleSetsKey() {
  return ['#Action=ListReceiptRuleSets'] as const
}

export function getActionListTemplatesKey() {
  return ['#Action=ListTemplates'] as const
}

export function getActionListVerifiedEmailAddressesKey() {
  return ['#Action=ListVerifiedEmailAddresses'] as const
}

export function getActionPutConfigurationSetDeliveryOptionsKey() {
  return ['#Action=PutConfigurationSetDeliveryOptions'] as const
}

export function getActionPutIdentityPolicyKey() {
  return ['#Action=PutIdentityPolicy'] as const
}

export function getActionReorderReceiptRuleSetKey() {
  return ['#Action=ReorderReceiptRuleSet'] as const
}

export function getActionSendBounceKey() {
  return ['#Action=SendBounce'] as const
}

export function getActionSendBulkTemplatedEmailKey() {
  return ['#Action=SendBulkTemplatedEmail'] as const
}

export function getActionSendCustomVerificationEmailKey() {
  return ['#Action=SendCustomVerificationEmail'] as const
}

export function getActionSendEmailKey() {
  return ['#Action=SendEmail'] as const
}

export function getActionSendRawEmailKey() {
  return ['#Action=SendRawEmail'] as const
}

export function getActionSendTemplatedEmailKey() {
  return ['#Action=SendTemplatedEmail'] as const
}

export function getActionSetActiveReceiptRuleSetKey() {
  return ['#Action=SetActiveReceiptRuleSet'] as const
}

export function getActionSetIdentityDkimEnabledKey() {
  return ['#Action=SetIdentityDkimEnabled'] as const
}

export function getActionSetIdentityFeedbackForwardingEnabledKey() {
  return ['#Action=SetIdentityFeedbackForwardingEnabled'] as const
}

export function getActionSetIdentityHeadersInNotificationsEnabledKey() {
  return ['#Action=SetIdentityHeadersInNotificationsEnabled'] as const
}

export function getActionSetIdentityMailFromDomainKey() {
  return ['#Action=SetIdentityMailFromDomain'] as const
}

export function getActionSetIdentityNotificationTopicKey() {
  return ['#Action=SetIdentityNotificationTopic'] as const
}

export function getActionSetReceiptRulePositionKey() {
  return ['#Action=SetReceiptRulePosition'] as const
}

export function getActionTestRenderTemplateKey() {
  return ['#Action=TestRenderTemplate'] as const
}

export function getActionUpdateAccountSendingEnabledKey() {
  return ['#Action=UpdateAccountSendingEnabled'] as const
}

export function getActionUpdateConfigurationSetEventDestinationKey() {
  return ['#Action=UpdateConfigurationSetEventDestination'] as const
}

export function getActionUpdateConfigurationSetReputationMetricsEnabledKey() {
  return ['#Action=UpdateConfigurationSetReputationMetricsEnabled'] as const
}

export function getActionUpdateConfigurationSetSendingEnabledKey() {
  return ['#Action=UpdateConfigurationSetSendingEnabled'] as const
}

export function getActionUpdateConfigurationSetTrackingOptionsKey() {
  return ['#Action=UpdateConfigurationSetTrackingOptions'] as const
}

export function getActionUpdateCustomVerificationEmailTemplateKey() {
  return ['#Action=UpdateCustomVerificationEmailTemplate'] as const
}

export function getActionUpdateReceiptRuleKey() {
  return ['#Action=UpdateReceiptRule'] as const
}

export function getActionUpdateTemplateKey() {
  return ['#Action=UpdateTemplate'] as const
}

export function getActionVerifyDomainDkimKey() {
  return ['#Action=VerifyDomainDkim'] as const
}

export function getActionVerifyDomainIdentityKey() {
  return ['#Action=VerifyDomainIdentity'] as const
}

export function getActionVerifyEmailAddressKey() {
  return ['#Action=VerifyEmailAddress'] as const
}

export function getActionVerifyEmailIdentityKey() {
  return ['#Action=VerifyEmailIdentity'] as const
}

export function getActionCloneReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CloneReceiptRuleSet', '/#Action=CloneReceiptRuleSet', keyArgs] as const
}

export function getActionCloneReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCloneReceiptRuleSetQueryKey>
  >({
    queryKey: getActionCloneReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CloneReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCloneReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCloneReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCloneReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCloneReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCloneReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCloneReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCloneReceiptRuleSetMutationKey() {
  return ['#Action=CloneReceiptRuleSet', '/#Action=CloneReceiptRuleSet', 'POST'] as const
}

export function getPostActionCloneReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCloneReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CloneReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCloneReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCloneReceiptRuleSetMutationOptions<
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

export function getActionCreateConfigurationSetQueryKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateConfigurationSet', '/#Action=CreateConfigurationSet', keyArgs] as const
}

export function getActionCreateConfigurationSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateConfigurationSetQueryKey>
  >({
    queryKey: getActionCreateConfigurationSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateConfigurationSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateConfigurationSetMutationKey() {
  return ['#Action=CreateConfigurationSet', '/#Action=CreateConfigurationSet', 'POST'] as const
}

export function getPostActionCreateConfigurationSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateConfigurationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateConfigurationSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateConfigurationSetMutationOptions<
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

export function getActionCreateConfigurationSetEventDestinationQueryKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateConfigurationSetEventDestination',
    '/#Action=CreateConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function getActionCreateConfigurationSetEventDestinationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateConfigurationSetEventDestinationQueryKey>
  >({
    queryKey: getActionCreateConfigurationSetEventDestinationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateConfigurationSetEventDestination'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateConfigurationSetEventDestinationMutationKey() {
  return [
    '#Action=CreateConfigurationSetEventDestination',
    '/#Action=CreateConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function getPostActionCreateConfigurationSetEventDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateConfigurationSetEventDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateConfigurationSetEventDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateConfigurationSetEventDestinationMutationOptions<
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

export function getActionCreateConfigurationSetTrackingOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateConfigurationSetTrackingOptions',
    '/#Action=CreateConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function getActionCreateConfigurationSetTrackingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateConfigurationSetTrackingOptionsQueryKey>
  >({
    queryKey: getActionCreateConfigurationSetTrackingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateConfigurationSetTrackingOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateConfigurationSetTrackingOptionsMutationKey() {
  return [
    '#Action=CreateConfigurationSetTrackingOptions',
    '/#Action=CreateConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function getPostActionCreateConfigurationSetTrackingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateConfigurationSetTrackingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateConfigurationSetTrackingOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateConfigurationSetTrackingOptionsMutationOptions<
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

export function getActionCreateCustomVerificationEmailTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateCustomVerificationEmailTemplate',
    '/#Action=CreateCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function getActionCreateCustomVerificationEmailTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateCustomVerificationEmailTemplateQueryKey>
  >({
    queryKey: getActionCreateCustomVerificationEmailTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCustomVerificationEmailTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateCustomVerificationEmailTemplateMutationKey() {
  return [
    '#Action=CreateCustomVerificationEmailTemplate',
    '/#Action=CreateCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function getPostActionCreateCustomVerificationEmailTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateCustomVerificationEmailTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCustomVerificationEmailTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateCustomVerificationEmailTemplateMutationOptions<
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

export function getActionCreateReceiptFilterQueryKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptFilter', '/#Action=CreateReceiptFilter', keyArgs] as const
}

export function getActionCreateReceiptFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateReceiptFilterQueryKey>
  >({
    queryKey: getActionCreateReceiptFilterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateReceiptFilter'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateReceiptFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateReceiptFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateReceiptFilterMutationKey() {
  return ['#Action=CreateReceiptFilter', '/#Action=CreateReceiptFilter', 'POST'] as const
}

export function getPostActionCreateReceiptFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateReceiptFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateReceiptFilter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateReceiptFilterMutationOptions<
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

export function getActionCreateReceiptRuleQueryKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptRule', '/#Action=CreateReceiptRule', keyArgs] as const
}

export function getActionCreateReceiptRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateReceiptRuleQueryKey>
  >({
    queryKey: getActionCreateReceiptRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateReceiptRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateReceiptRuleMutationKey() {
  return ['#Action=CreateReceiptRule', '/#Action=CreateReceiptRule', 'POST'] as const
}

export function getPostActionCreateReceiptRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateReceiptRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateReceiptRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateReceiptRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptRuleSet', '/#Action=CreateReceiptRuleSet', keyArgs] as const
}

export function getActionCreateReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateReceiptRuleSetQueryKey>
  >({
    queryKey: getActionCreateReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateReceiptRuleSetMutationKey() {
  return ['#Action=CreateReceiptRuleSet', '/#Action=CreateReceiptRuleSet', 'POST'] as const
}

export function getPostActionCreateReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateReceiptRuleSetMutationOptions<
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

export function getActionCreateTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTemplate', '/#Action=CreateTemplate', keyArgs] as const
}

export function getActionCreateTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateTemplateQueryKey>
  >({
    queryKey: getActionCreateTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateTemplateMutationKey() {
  return ['#Action=CreateTemplate', '/#Action=CreateTemplate', 'POST'] as const
}

export function getPostActionCreateTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteConfigurationSetQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteConfigurationSet', '/#Action=DeleteConfigurationSet', keyArgs] as const
}

export function getActionDeleteConfigurationSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteConfigurationSetQueryKey>
  >({
    queryKey: getActionDeleteConfigurationSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteConfigurationSetMutationKey() {
  return ['#Action=DeleteConfigurationSet', '/#Action=DeleteConfigurationSet', 'POST'] as const
}

export function getPostActionDeleteConfigurationSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteConfigurationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteConfigurationSetMutationOptions<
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

export function getActionDeleteConfigurationSetEventDestinationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteConfigurationSetEventDestination',
    '/#Action=DeleteConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function getActionDeleteConfigurationSetEventDestinationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteConfigurationSetEventDestinationQueryKey>
  >({
    queryKey: getActionDeleteConfigurationSetEventDestinationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSetEventDestination'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteConfigurationSetEventDestinationMutationKey() {
  return [
    '#Action=DeleteConfigurationSetEventDestination',
    '/#Action=DeleteConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function getPostActionDeleteConfigurationSetEventDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteConfigurationSetEventDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSetEventDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteConfigurationSetEventDestinationMutationOptions<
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

export function getActionDeleteConfigurationSetTrackingOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteConfigurationSetTrackingOptions',
    '/#Action=DeleteConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function getActionDeleteConfigurationSetTrackingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteConfigurationSetTrackingOptionsQueryKey>
  >({
    queryKey: getActionDeleteConfigurationSetTrackingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSetTrackingOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteConfigurationSetTrackingOptionsMutationKey() {
  return [
    '#Action=DeleteConfigurationSetTrackingOptions',
    '/#Action=DeleteConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function getPostActionDeleteConfigurationSetTrackingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteConfigurationSetTrackingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteConfigurationSetTrackingOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteConfigurationSetTrackingOptionsMutationOptions<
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

export function getActionDeleteCustomVerificationEmailTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteCustomVerificationEmailTemplate',
    '/#Action=DeleteCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function getActionDeleteCustomVerificationEmailTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteCustomVerificationEmailTemplateQueryKey>
  >({
    queryKey: getActionDeleteCustomVerificationEmailTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCustomVerificationEmailTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteCustomVerificationEmailTemplateMutationKey() {
  return [
    '#Action=DeleteCustomVerificationEmailTemplate',
    '/#Action=DeleteCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function getPostActionDeleteCustomVerificationEmailTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteCustomVerificationEmailTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCustomVerificationEmailTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteCustomVerificationEmailTemplateMutationOptions<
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

export function getActionDeleteIdentityQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteIdentity', '/#Action=DeleteIdentity', keyArgs] as const
}

export function getActionDeleteIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteIdentityQueryKey>
  >({
    queryKey: getActionDeleteIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteIdentity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteIdentityMutationKey() {
  return ['#Action=DeleteIdentity', '/#Action=DeleteIdentity', 'POST'] as const
}

export function getPostActionDeleteIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteIdentity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteIdentityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteIdentityPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteIdentityPolicy', '/#Action=DeleteIdentityPolicy', keyArgs] as const
}

export function getActionDeleteIdentityPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteIdentityPolicyQueryKey>
  >({
    queryKey: getActionDeleteIdentityPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteIdentityPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteIdentityPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteIdentityPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteIdentityPolicyMutationKey() {
  return ['#Action=DeleteIdentityPolicy', '/#Action=DeleteIdentityPolicy', 'POST'] as const
}

export function getPostActionDeleteIdentityPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteIdentityPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteIdentityPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteIdentityPolicyMutationOptions<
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

export function getActionDeleteReceiptFilterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptFilter', '/#Action=DeleteReceiptFilter', keyArgs] as const
}

export function getActionDeleteReceiptFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteReceiptFilterQueryKey>
  >({
    queryKey: getActionDeleteReceiptFilterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteReceiptFilter'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteReceiptFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteReceiptFilterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteReceiptFilterMutationKey() {
  return ['#Action=DeleteReceiptFilter', '/#Action=DeleteReceiptFilter', 'POST'] as const
}

export function getPostActionDeleteReceiptFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteReceiptFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteReceiptFilter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteReceiptFilterMutationOptions<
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

export function getActionDeleteReceiptRuleQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptRule', '/#Action=DeleteReceiptRule', keyArgs] as const
}

export function getActionDeleteReceiptRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteReceiptRuleQueryKey>
  >({
    queryKey: getActionDeleteReceiptRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteReceiptRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteReceiptRuleMutationKey() {
  return ['#Action=DeleteReceiptRule', '/#Action=DeleteReceiptRule', 'POST'] as const
}

export function getPostActionDeleteReceiptRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteReceiptRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteReceiptRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteReceiptRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptRuleSet', '/#Action=DeleteReceiptRuleSet', keyArgs] as const
}

export function getActionDeleteReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteReceiptRuleSetQueryKey>
  >({
    queryKey: getActionDeleteReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteReceiptRuleSetMutationKey() {
  return ['#Action=DeleteReceiptRuleSet', '/#Action=DeleteReceiptRuleSet', 'POST'] as const
}

export function getPostActionDeleteReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteReceiptRuleSetMutationOptions<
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

export function getActionDeleteTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTemplate', '/#Action=DeleteTemplate', keyArgs] as const
}

export function getActionDeleteTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteTemplateQueryKey>
  >({
    queryKey: getActionDeleteTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteTemplateMutationKey() {
  return ['#Action=DeleteTemplate', '/#Action=DeleteTemplate', 'POST'] as const
}

export function getPostActionDeleteTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteVerifiedEmailAddressQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteVerifiedEmailAddress',
    '/#Action=DeleteVerifiedEmailAddress',
    keyArgs,
  ] as const
}

export function getActionDeleteVerifiedEmailAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteVerifiedEmailAddressQueryKey>
  >({
    queryKey: getActionDeleteVerifiedEmailAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteVerifiedEmailAddress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteVerifiedEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteVerifiedEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteVerifiedEmailAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteVerifiedEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteVerifiedEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteVerifiedEmailAddressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteVerifiedEmailAddressMutationKey() {
  return [
    '#Action=DeleteVerifiedEmailAddress',
    '/#Action=DeleteVerifiedEmailAddress',
    'POST',
  ] as const
}

export function getPostActionDeleteVerifiedEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteVerifiedEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteVerifiedEmailAddress'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteVerifiedEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteVerifiedEmailAddressMutationOptions<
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

export function getActionDescribeActiveReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeActiveReceiptRuleSet',
    '/#Action=DescribeActiveReceiptRuleSet',
    keyArgs,
  ] as const
}

export function getActionDescribeActiveReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeActiveReceiptRuleSetQueryKey>
  >({
    queryKey: getActionDescribeActiveReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeActiveReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeActiveReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeActiveReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeActiveReceiptRuleSetMutationKey() {
  return [
    '#Action=DescribeActiveReceiptRuleSet',
    '/#Action=DescribeActiveReceiptRuleSet',
    'POST',
  ] as const
}

export function getPostActionDescribeActiveReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeActiveReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeActiveReceiptRuleSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeActiveReceiptRuleSetMutationOptions<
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

export function getActionDescribeConfigurationSetQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeConfigurationSet', '/#Action=DescribeConfigurationSet', keyArgs] as const
}

export function getActionDescribeConfigurationSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeConfigurationSetQueryKey>
  >({
    queryKey: getActionDescribeConfigurationSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeConfigurationSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeConfigurationSetMutationKey() {
  return ['#Action=DescribeConfigurationSet', '/#Action=DescribeConfigurationSet', 'POST'] as const
}

export function getPostActionDescribeConfigurationSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeConfigurationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeConfigurationSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeConfigurationSetMutationOptions<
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

export function getActionDescribeReceiptRuleQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReceiptRule', '/#Action=DescribeReceiptRule', keyArgs] as const
}

export function getActionDescribeReceiptRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReceiptRuleQueryKey>
  >({
    queryKey: getActionDescribeReceiptRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReceiptRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeReceiptRuleMutationKey() {
  return ['#Action=DescribeReceiptRule', '/#Action=DescribeReceiptRule', 'POST'] as const
}

export function getPostActionDescribeReceiptRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReceiptRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReceiptRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeReceiptRuleMutationOptions<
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

export function getActionDescribeReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReceiptRuleSet', '/#Action=DescribeReceiptRuleSet', keyArgs] as const
}

export function getActionDescribeReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReceiptRuleSetQueryKey>
  >({
    queryKey: getActionDescribeReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeReceiptRuleSetMutationKey() {
  return ['#Action=DescribeReceiptRuleSet', '/#Action=DescribeReceiptRuleSet', 'POST'] as const
}

export function getPostActionDescribeReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeReceiptRuleSetMutationOptions<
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

export function getActionGetAccountSendingEnabledQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccountSendingEnabled', '/#Action=GetAccountSendingEnabled', keyArgs] as const
}

export function getActionGetAccountSendingEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccountSendingEnabledQueryKey>
  >({
    queryKey: getActionGetAccountSendingEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccountSendingEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccountSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetAccountSendingEnabledMutationKey() {
  return ['#Action=GetAccountSendingEnabled', '/#Action=GetAccountSendingEnabled', 'POST'] as const
}

export function getPostActionGetAccountSendingEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccountSendingEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccountSendingEnabled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccountSendingEnabledMutationOptions<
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

export function getActionGetCustomVerificationEmailTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetCustomVerificationEmailTemplate',
    '/#Action=GetCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function getActionGetCustomVerificationEmailTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetCustomVerificationEmailTemplateQueryKey>
  >({
    queryKey: getActionGetCustomVerificationEmailTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetCustomVerificationEmailTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetCustomVerificationEmailTemplateMutationKey() {
  return [
    '#Action=GetCustomVerificationEmailTemplate',
    '/#Action=GetCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function getPostActionGetCustomVerificationEmailTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetCustomVerificationEmailTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetCustomVerificationEmailTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetCustomVerificationEmailTemplateMutationOptions<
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

export function getActionGetIdentityDkimAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityDkimAttributes',
    '/#Action=GetIdentityDkimAttributes',
    keyArgs,
  ] as const
}

export function getActionGetIdentityDkimAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetIdentityDkimAttributesQueryKey>
  >({
    queryKey: getActionGetIdentityDkimAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetIdentityDkimAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetIdentityDkimAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityDkimAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetIdentityDkimAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetIdentityDkimAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityDkimAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetIdentityDkimAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetIdentityDkimAttributesMutationKey() {
  return [
    '#Action=GetIdentityDkimAttributes',
    '/#Action=GetIdentityDkimAttributes',
    'POST',
  ] as const
}

export function getPostActionGetIdentityDkimAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetIdentityDkimAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetIdentityDkimAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetIdentityDkimAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetIdentityDkimAttributesMutationOptions<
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

export function getActionGetIdentityMailFromDomainAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityMailFromDomainAttributes',
    '/#Action=GetIdentityMailFromDomainAttributes',
    keyArgs,
  ] as const
}

export function getActionGetIdentityMailFromDomainAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetIdentityMailFromDomainAttributesQueryKey>
  >({
    queryKey: getActionGetIdentityMailFromDomainAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetIdentityMailFromDomainAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetIdentityMailFromDomainAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityMailFromDomainAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetIdentityMailFromDomainAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetIdentityMailFromDomainAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityMailFromDomainAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetIdentityMailFromDomainAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetIdentityMailFromDomainAttributesMutationKey() {
  return [
    '#Action=GetIdentityMailFromDomainAttributes',
    '/#Action=GetIdentityMailFromDomainAttributes',
    'POST',
  ] as const
}

export function getPostActionGetIdentityMailFromDomainAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetIdentityMailFromDomainAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetIdentityMailFromDomainAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetIdentityMailFromDomainAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetIdentityMailFromDomainAttributesMutationOptions<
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

export function getActionGetIdentityNotificationAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityNotificationAttributes',
    '/#Action=GetIdentityNotificationAttributes',
    keyArgs,
  ] as const
}

export function getActionGetIdentityNotificationAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetIdentityNotificationAttributesQueryKey>
  >({
    queryKey: getActionGetIdentityNotificationAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetIdentityNotificationAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetIdentityNotificationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityNotificationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetIdentityNotificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetIdentityNotificationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityNotificationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetIdentityNotificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetIdentityNotificationAttributesMutationKey() {
  return [
    '#Action=GetIdentityNotificationAttributes',
    '/#Action=GetIdentityNotificationAttributes',
    'POST',
  ] as const
}

export function getPostActionGetIdentityNotificationAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetIdentityNotificationAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetIdentityNotificationAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetIdentityNotificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetIdentityNotificationAttributes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetIdentityNotificationAttributesMutationOptions<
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

export function getActionGetIdentityPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetIdentityPolicies', '/#Action=GetIdentityPolicies', keyArgs] as const
}

export function getActionGetIdentityPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetIdentityPoliciesQueryKey>
  >({
    queryKey: getActionGetIdentityPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetIdentityPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetIdentityPoliciesMutationKey() {
  return ['#Action=GetIdentityPolicies', '/#Action=GetIdentityPolicies', 'POST'] as const
}

export function getPostActionGetIdentityPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetIdentityPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetIdentityPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetIdentityPoliciesMutationOptions<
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

export function getActionGetIdentityVerificationAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityVerificationAttributes',
    '/#Action=GetIdentityVerificationAttributes',
    keyArgs,
  ] as const
}

export function getActionGetIdentityVerificationAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetIdentityVerificationAttributesQueryKey>
  >({
    queryKey: getActionGetIdentityVerificationAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetIdentityVerificationAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetIdentityVerificationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityVerificationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetIdentityVerificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetIdentityVerificationAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetIdentityVerificationAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetIdentityVerificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetIdentityVerificationAttributesMutationKey() {
  return [
    '#Action=GetIdentityVerificationAttributes',
    '/#Action=GetIdentityVerificationAttributes',
    'POST',
  ] as const
}

export function getPostActionGetIdentityVerificationAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetIdentityVerificationAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetIdentityVerificationAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetIdentityVerificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetIdentityVerificationAttributes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetIdentityVerificationAttributesMutationOptions<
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

export function getActionGetSendQuotaQueryKey(
  options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSendQuota', '/#Action=GetSendQuota', keyArgs] as const
}

export function getActionGetSendQuotaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSendQuotaQueryKey>
  >({
    queryKey: getActionGetSendQuotaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSendQuota'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSendQuota<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSendQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSendQuotaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSendQuota<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSendQuotaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSendQuotaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSendQuotaMutationKey() {
  return ['#Action=GetSendQuota', '/#Action=GetSendQuota', 'POST'] as const
}

export function getPostActionGetSendQuotaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSendQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSendQuota'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSendQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSendQuotaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetSendStatisticsQueryKey(
  options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSendStatistics', '/#Action=GetSendStatistics', keyArgs] as const
}

export function getActionGetSendStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSendStatisticsQueryKey>
  >({
    queryKey: getActionGetSendStatisticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSendStatistics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSendStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSendStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSendStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSendStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSendStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSendStatisticsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSendStatisticsMutationKey() {
  return ['#Action=GetSendStatistics', '/#Action=GetSendStatistics', 'POST'] as const
}

export function getPostActionGetSendStatisticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSendStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSendStatistics'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSendStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSendStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetTemplate', '/#Action=GetTemplate', keyArgs] as const
}

export function getActionGetTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetTemplateQueryKey>
  >({
    queryKey: getActionGetTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetTemplateMutationKey() {
  return ['#Action=GetTemplate', '/#Action=GetTemplate', 'POST'] as const
}

export function getPostActionGetTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListConfigurationSetsQueryKey(
  options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListConfigurationSets', '/#Action=ListConfigurationSets', keyArgs] as const
}

export function getActionListConfigurationSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListConfigurationSetsQueryKey>
  >({
    queryKey: getActionListConfigurationSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListConfigurationSets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListConfigurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListConfigurationSetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListConfigurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListConfigurationSetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListConfigurationSetsMutationKey() {
  return ['#Action=ListConfigurationSets', '/#Action=ListConfigurationSets', 'POST'] as const
}

export function getPostActionListConfigurationSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListConfigurationSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListConfigurationSets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListConfigurationSetsMutationOptions<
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

export function getActionListCustomVerificationEmailTemplatesQueryKey(
  options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListCustomVerificationEmailTemplates',
    '/#Action=ListCustomVerificationEmailTemplates',
    keyArgs,
  ] as const
}

export function getActionListCustomVerificationEmailTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListCustomVerificationEmailTemplatesQueryKey>
  >({
    queryKey: getActionListCustomVerificationEmailTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListCustomVerificationEmailTemplates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListCustomVerificationEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListCustomVerificationEmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListCustomVerificationEmailTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListCustomVerificationEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListCustomVerificationEmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListCustomVerificationEmailTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListCustomVerificationEmailTemplatesMutationKey() {
  return [
    '#Action=ListCustomVerificationEmailTemplates',
    '/#Action=ListCustomVerificationEmailTemplates',
    'POST',
  ] as const
}

export function getPostActionListCustomVerificationEmailTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListCustomVerificationEmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListCustomVerificationEmailTemplates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListCustomVerificationEmailTemplatesMutationOptions<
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

export function getActionListIdentitiesQueryKey(
  options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListIdentities', '/#Action=ListIdentities', keyArgs] as const
}

export function getActionListIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListIdentitiesQueryKey>
  >({
    queryKey: getActionListIdentitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListIdentities'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListIdentities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListIdentities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListIdentitiesMutationKey() {
  return ['#Action=ListIdentities', '/#Action=ListIdentities', 'POST'] as const
}

export function getPostActionListIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListIdentities']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListIdentities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListIdentities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListIdentities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListIdentities']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListIdentities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListIdentitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListIdentityPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListIdentityPolicies', '/#Action=ListIdentityPolicies', keyArgs] as const
}

export function getActionListIdentityPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListIdentityPoliciesQueryKey>
  >({
    queryKey: getActionListIdentityPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListIdentityPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListIdentityPoliciesMutationKey() {
  return ['#Action=ListIdentityPolicies', '/#Action=ListIdentityPolicies', 'POST'] as const
}

export function getPostActionListIdentityPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListIdentityPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListIdentityPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListIdentityPoliciesMutationOptions<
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

export function getActionListReceiptFiltersQueryKey(
  options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListReceiptFilters', '/#Action=ListReceiptFilters', keyArgs] as const
}

export function getActionListReceiptFiltersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListReceiptFiltersQueryKey>
  >({
    queryKey: getActionListReceiptFiltersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListReceiptFilters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListReceiptFilters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListReceiptFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListReceiptFiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListReceiptFilters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListReceiptFiltersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListReceiptFiltersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListReceiptFiltersMutationKey() {
  return ['#Action=ListReceiptFilters', '/#Action=ListReceiptFilters', 'POST'] as const
}

export function getPostActionListReceiptFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListReceiptFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListReceiptFilters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListReceiptFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListReceiptFiltersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListReceiptRuleSetsQueryKey(
  options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListReceiptRuleSets', '/#Action=ListReceiptRuleSets', keyArgs] as const
}

export function getActionListReceiptRuleSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListReceiptRuleSetsQueryKey>
  >({
    queryKey: getActionListReceiptRuleSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListReceiptRuleSets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListReceiptRuleSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListReceiptRuleSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListReceiptRuleSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListReceiptRuleSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListReceiptRuleSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListReceiptRuleSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListReceiptRuleSetsMutationKey() {
  return ['#Action=ListReceiptRuleSets', '/#Action=ListReceiptRuleSets', 'POST'] as const
}

export function getPostActionListReceiptRuleSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListReceiptRuleSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListReceiptRuleSets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListReceiptRuleSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListReceiptRuleSetsMutationOptions<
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

export function getActionListTemplatesQueryKey(
  options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTemplates', '/#Action=ListTemplates', keyArgs] as const
}

export function getActionListTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTemplatesQueryKey>
  >({
    queryKey: getActionListTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTemplates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListTemplatesMutationKey() {
  return ['#Action=ListTemplates', '/#Action=ListTemplates', 'POST'] as const
}

export function getPostActionListTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTemplates']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTemplates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListTemplates']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListTemplates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionListVerifiedEmailAddressesQueryKey(
  options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListVerifiedEmailAddresses',
    '/#Action=ListVerifiedEmailAddresses',
    keyArgs,
  ] as const
}

export function getActionListVerifiedEmailAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListVerifiedEmailAddressesQueryKey>
  >({
    queryKey: getActionListVerifiedEmailAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListVerifiedEmailAddresses'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListVerifiedEmailAddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListVerifiedEmailAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListVerifiedEmailAddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListVerifiedEmailAddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListVerifiedEmailAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListVerifiedEmailAddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListVerifiedEmailAddressesMutationKey() {
  return [
    '#Action=ListVerifiedEmailAddresses',
    '/#Action=ListVerifiedEmailAddresses',
    'POST',
  ] as const
}

export function getPostActionListVerifiedEmailAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListVerifiedEmailAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListVerifiedEmailAddresses'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListVerifiedEmailAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListVerifiedEmailAddressesMutationOptions<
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

export function getActionPutConfigurationSetDeliveryOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutConfigurationSetDeliveryOptions',
    '/#Action=PutConfigurationSetDeliveryOptions',
    keyArgs,
  ] as const
}

export function getActionPutConfigurationSetDeliveryOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutConfigurationSetDeliveryOptionsQueryKey>
  >({
    queryKey: getActionPutConfigurationSetDeliveryOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutConfigurationSetDeliveryOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutConfigurationSetDeliveryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutConfigurationSetDeliveryOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionPutConfigurationSetDeliveryOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPutConfigurationSetDeliveryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutConfigurationSetDeliveryOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionPutConfigurationSetDeliveryOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionPutConfigurationSetDeliveryOptionsMutationKey() {
  return [
    '#Action=PutConfigurationSetDeliveryOptions',
    '/#Action=PutConfigurationSetDeliveryOptions',
    'POST',
  ] as const
}

export function getPostActionPutConfigurationSetDeliveryOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutConfigurationSetDeliveryOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutConfigurationSetDeliveryOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutConfigurationSetDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutConfigurationSetDeliveryOptionsMutationOptions<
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

export function getActionPutIdentityPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutIdentityPolicy', '/#Action=PutIdentityPolicy', keyArgs] as const
}

export function getActionPutIdentityPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPutIdentityPolicyQueryKey>
  >({
    queryKey: getActionPutIdentityPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PutIdentityPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPutIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutIdentityPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPutIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPutIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPutIdentityPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPutIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPutIdentityPolicyMutationKey() {
  return ['#Action=PutIdentityPolicy', '/#Action=PutIdentityPolicy', 'POST'] as const
}

export function getPostActionPutIdentityPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPutIdentityPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PutIdentityPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPutIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPutIdentityPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionReorderReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ReorderReceiptRuleSet', '/#Action=ReorderReceiptRuleSet', keyArgs] as const
}

export function getActionReorderReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionReorderReceiptRuleSetQueryKey>
  >({
    queryKey: getActionReorderReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ReorderReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionReorderReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionReorderReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionReorderReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionReorderReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionReorderReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionReorderReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionReorderReceiptRuleSetMutationKey() {
  return ['#Action=ReorderReceiptRuleSet', '/#Action=ReorderReceiptRuleSet', 'POST'] as const
}

export function getPostActionReorderReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionReorderReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ReorderReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionReorderReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionReorderReceiptRuleSetMutationOptions<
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

export function getActionSendBounceQueryKey(
  options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendBounce', '/#Action=SendBounce', keyArgs] as const
}

export function getActionSendBounceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendBounceQueryKey>
  >({
    queryKey: getActionSendBounceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendBounce'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendBounce<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendBounceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSendBounceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSendBounce<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendBounceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSendBounceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSendBounceMutationKey() {
  return ['#Action=SendBounce', '/#Action=SendBounce', 'POST'] as const
}

export function getPostActionSendBounceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendBounce']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendBounce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendBounceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendBounce'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendBounce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendBounce']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendBounce']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendBounceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSendBulkTemplatedEmailQueryKey(
  options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendBulkTemplatedEmail', '/#Action=SendBulkTemplatedEmail', keyArgs] as const
}

export function getActionSendBulkTemplatedEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendBulkTemplatedEmailQueryKey>
  >({
    queryKey: getActionSendBulkTemplatedEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendBulkTemplatedEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendBulkTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendBulkTemplatedEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSendBulkTemplatedEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSendBulkTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendBulkTemplatedEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSendBulkTemplatedEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSendBulkTemplatedEmailMutationKey() {
  return ['#Action=SendBulkTemplatedEmail', '/#Action=SendBulkTemplatedEmail', 'POST'] as const
}

export function getPostActionSendBulkTemplatedEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendBulkTemplatedEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendBulkTemplatedEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendBulkTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendBulkTemplatedEmailMutationOptions<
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

export function getActionSendCustomVerificationEmailQueryKey(
  options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SendCustomVerificationEmail',
    '/#Action=SendCustomVerificationEmail',
    keyArgs,
  ] as const
}

export function getActionSendCustomVerificationEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendCustomVerificationEmailQueryKey>
  >({
    queryKey: getActionSendCustomVerificationEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendCustomVerificationEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendCustomVerificationEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendCustomVerificationEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSendCustomVerificationEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSendCustomVerificationEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendCustomVerificationEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSendCustomVerificationEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSendCustomVerificationEmailMutationKey() {
  return [
    '#Action=SendCustomVerificationEmail',
    '/#Action=SendCustomVerificationEmail',
    'POST',
  ] as const
}

export function getPostActionSendCustomVerificationEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendCustomVerificationEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendCustomVerificationEmail'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendCustomVerificationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendCustomVerificationEmailMutationOptions<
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

export function getActionSendEmailQueryKey(
  options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendEmail', '/#Action=SendEmail', keyArgs] as const
}

export function getActionSendEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendEmailQueryKey>
  >({
    queryKey: getActionSendEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSendEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSendEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSendEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSendEmailMutationKey() {
  return ['#Action=SendEmail', '/#Action=SendEmail', 'POST'] as const
}

export function getPostActionSendEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendEmail']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSendRawEmailQueryKey(
  options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendRawEmail', '/#Action=SendRawEmail', keyArgs] as const
}

export function getActionSendRawEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendRawEmailQueryKey>
  >({
    queryKey: getActionSendRawEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendRawEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendRawEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendRawEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSendRawEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSendRawEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendRawEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSendRawEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSendRawEmailMutationKey() {
  return ['#Action=SendRawEmail', '/#Action=SendRawEmail', 'POST'] as const
}

export function getPostActionSendRawEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendRawEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendRawEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendRawEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendRawEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSendTemplatedEmailQueryKey(
  options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendTemplatedEmail', '/#Action=SendTemplatedEmail', keyArgs] as const
}

export function getActionSendTemplatedEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSendTemplatedEmailQueryKey>
  >({
    queryKey: getActionSendTemplatedEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SendTemplatedEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSendTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendTemplatedEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSendTemplatedEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSendTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSendTemplatedEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSendTemplatedEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSendTemplatedEmailMutationKey() {
  return ['#Action=SendTemplatedEmail', '/#Action=SendTemplatedEmail', 'POST'] as const
}

export function getPostActionSendTemplatedEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSendTemplatedEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SendTemplatedEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSendTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[0]
          options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSendTemplatedEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetActiveReceiptRuleSetQueryKey(
  options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetActiveReceiptRuleSet', '/#Action=SetActiveReceiptRuleSet', keyArgs] as const
}

export function getActionSetActiveReceiptRuleSetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetActiveReceiptRuleSetQueryKey>
  >({
    queryKey: getActionSetActiveReceiptRuleSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetActiveReceiptRuleSet'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetActiveReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetActiveReceiptRuleSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetActiveReceiptRuleSetMutationKey() {
  return ['#Action=SetActiveReceiptRuleSet', '/#Action=SetActiveReceiptRuleSet', 'POST'] as const
}

export function getPostActionSetActiveReceiptRuleSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetActiveReceiptRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetActiveReceiptRuleSet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetActiveReceiptRuleSetMutationOptions<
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

export function getActionSetIdentityDkimEnabledQueryKey(
  options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetIdentityDkimEnabled', '/#Action=SetIdentityDkimEnabled', keyArgs] as const
}

export function getActionSetIdentityDkimEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIdentityDkimEnabledQueryKey>
  >({
    queryKey: getActionSetIdentityDkimEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIdentityDkimEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIdentityDkimEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityDkimEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetIdentityDkimEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetIdentityDkimEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityDkimEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetIdentityDkimEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetIdentityDkimEnabledMutationKey() {
  return ['#Action=SetIdentityDkimEnabled', '/#Action=SetIdentityDkimEnabled', 'POST'] as const
}

export function getPostActionSetIdentityDkimEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIdentityDkimEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIdentityDkimEnabled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIdentityDkimEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIdentityDkimEnabledMutationOptions<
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

export function getActionSetIdentityFeedbackForwardingEnabledQueryKey(
  options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityFeedbackForwardingEnabled',
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    keyArgs,
  ] as const
}

export function getActionSetIdentityFeedbackForwardingEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIdentityFeedbackForwardingEnabledQueryKey>
  >({
    queryKey: getActionSetIdentityFeedbackForwardingEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIdentityFeedbackForwardingEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIdentityFeedbackForwardingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityFeedbackForwardingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetIdentityFeedbackForwardingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetIdentityFeedbackForwardingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityFeedbackForwardingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetIdentityFeedbackForwardingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetIdentityFeedbackForwardingEnabledMutationKey() {
  return [
    '#Action=SetIdentityFeedbackForwardingEnabled',
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    'POST',
  ] as const
}

export function getPostActionSetIdentityFeedbackForwardingEnabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIdentityFeedbackForwardingEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIdentityFeedbackForwardingEnabled'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIdentityFeedbackForwardingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIdentityFeedbackForwardingEnabledMutationOptions<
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

export function getActionSetIdentityHeadersInNotificationsEnabledQueryKey(
  options: Parameters<
    (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityHeadersInNotificationsEnabled',
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    keyArgs,
  ] as const
}

export function getActionSetIdentityHeadersInNotificationsEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIdentityHeadersInNotificationsEnabledQueryKey>
  >({
    queryKey: getActionSetIdentityHeadersInNotificationsEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIdentityHeadersInNotificationsEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIdentityHeadersInNotificationsEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityHeadersInNotificationsEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetIdentityHeadersInNotificationsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetIdentityHeadersInNotificationsEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityHeadersInNotificationsEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetIdentityHeadersInNotificationsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetIdentityHeadersInNotificationsEnabledMutationKey() {
  return [
    '#Action=SetIdentityHeadersInNotificationsEnabled',
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    'POST',
  ] as const
}

export function getPostActionSetIdentityHeadersInNotificationsEnabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIdentityHeadersInNotificationsEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIdentityHeadersInNotificationsEnabled'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIdentityHeadersInNotificationsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIdentityHeadersInNotificationsEnabledMutationOptions<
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

export function getActionSetIdentityMailFromDomainQueryKey(
  options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityMailFromDomain',
    '/#Action=SetIdentityMailFromDomain',
    keyArgs,
  ] as const
}

export function getActionSetIdentityMailFromDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIdentityMailFromDomainQueryKey>
  >({
    queryKey: getActionSetIdentityMailFromDomainQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIdentityMailFromDomain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIdentityMailFromDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityMailFromDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetIdentityMailFromDomainQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetIdentityMailFromDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityMailFromDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetIdentityMailFromDomainQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetIdentityMailFromDomainMutationKey() {
  return [
    '#Action=SetIdentityMailFromDomain',
    '/#Action=SetIdentityMailFromDomain',
    'POST',
  ] as const
}

export function getPostActionSetIdentityMailFromDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIdentityMailFromDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIdentityMailFromDomain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIdentityMailFromDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIdentityMailFromDomainMutationOptions<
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

export function getActionSetIdentityNotificationTopicQueryKey(
  options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityNotificationTopic',
    '/#Action=SetIdentityNotificationTopic',
    keyArgs,
  ] as const
}

export function getActionSetIdentityNotificationTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIdentityNotificationTopicQueryKey>
  >({
    queryKey: getActionSetIdentityNotificationTopicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIdentityNotificationTopic'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIdentityNotificationTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityNotificationTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetIdentityNotificationTopicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetIdentityNotificationTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIdentityNotificationTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetIdentityNotificationTopicQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetIdentityNotificationTopicMutationKey() {
  return [
    '#Action=SetIdentityNotificationTopic',
    '/#Action=SetIdentityNotificationTopic',
    'POST',
  ] as const
}

export function getPostActionSetIdentityNotificationTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIdentityNotificationTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIdentityNotificationTopic'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIdentityNotificationTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIdentityNotificationTopicMutationOptions<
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

export function getActionSetReceiptRulePositionQueryKey(
  options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetReceiptRulePosition', '/#Action=SetReceiptRulePosition', keyArgs] as const
}

export function getActionSetReceiptRulePositionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetReceiptRulePositionQueryKey>
  >({
    queryKey: getActionSetReceiptRulePositionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetReceiptRulePosition'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetReceiptRulePosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetReceiptRulePositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetReceiptRulePositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetReceiptRulePosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetReceiptRulePositionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetReceiptRulePositionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSetReceiptRulePositionMutationKey() {
  return ['#Action=SetReceiptRulePosition', '/#Action=SetReceiptRulePosition', 'POST'] as const
}

export function getPostActionSetReceiptRulePositionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetReceiptRulePositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetReceiptRulePosition'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetReceiptRulePosition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetReceiptRulePositionMutationOptions<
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

export function getActionTestRenderTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TestRenderTemplate', '/#Action=TestRenderTemplate', keyArgs] as const
}

export function getActionTestRenderTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTestRenderTemplateQueryKey>
  >({
    queryKey: getActionTestRenderTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TestRenderTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTestRenderTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTestRenderTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTestRenderTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTestRenderTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTestRenderTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTestRenderTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTestRenderTemplateMutationKey() {
  return ['#Action=TestRenderTemplate', '/#Action=TestRenderTemplate', 'POST'] as const
}

export function getPostActionTestRenderTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTestRenderTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TestRenderTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTestRenderTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTestRenderTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateAccountSendingEnabledQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateAccountSendingEnabled',
    '/#Action=UpdateAccountSendingEnabled',
    keyArgs,
  ] as const
}

export function getActionUpdateAccountSendingEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateAccountSendingEnabledQueryKey>
  >({
    queryKey: getActionUpdateAccountSendingEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateAccountSendingEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccountSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateAccountSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateAccountSendingEnabledMutationKey() {
  return [
    '#Action=UpdateAccountSendingEnabled',
    '/#Action=UpdateAccountSendingEnabled',
    'POST',
  ] as const
}

export function getPostActionUpdateAccountSendingEnabledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateAccountSendingEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateAccountSendingEnabled'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateAccountSendingEnabledMutationOptions<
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

export function getActionUpdateConfigurationSetEventDestinationQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetEventDestination',
    '/#Action=UpdateConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function getActionUpdateConfigurationSetEventDestinationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateConfigurationSetEventDestinationQueryKey>
  >({
    queryKey: getActionUpdateConfigurationSetEventDestinationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetEventDestination'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateConfigurationSetEventDestination<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetEventDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateConfigurationSetEventDestinationMutationKey() {
  return [
    '#Action=UpdateConfigurationSetEventDestination',
    '/#Action=UpdateConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function getPostActionUpdateConfigurationSetEventDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateConfigurationSetEventDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetEventDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateConfigurationSetEventDestinationMutationOptions<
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

export function getActionUpdateConfigurationSetReputationMetricsEnabledQueryKey(
  options: Parameters<
    (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetReputationMetricsEnabled',
    '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    keyArgs,
  ] as const
}

export function getActionUpdateConfigurationSetReputationMetricsEnabledQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateConfigurationSetReputationMetricsEnabledQueryKey>
  >({
    queryKey: getActionUpdateConfigurationSetReputationMetricsEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        '#Action=UpdateConfigurationSetReputationMetricsEnabled'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateConfigurationSetReputationMetricsEnabled<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetReputationMetricsEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateConfigurationSetReputationMetricsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateConfigurationSetReputationMetricsEnabled<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetReputationMetricsEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateConfigurationSetReputationMetricsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateConfigurationSetReputationMetricsEnabledMutationKey() {
  return [
    '#Action=UpdateConfigurationSetReputationMetricsEnabled',
    '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    'POST',
  ] as const
}

export function getPostActionUpdateConfigurationSetReputationMetricsEnabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateConfigurationSetReputationMetricsEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=UpdateConfigurationSetReputationMetricsEnabled'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateConfigurationSetReputationMetricsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostActionUpdateConfigurationSetReputationMetricsEnabledMutationOptions<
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

export function getActionUpdateConfigurationSetSendingEnabledQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetSendingEnabled',
    '/#Action=UpdateConfigurationSetSendingEnabled',
    keyArgs,
  ] as const
}

export function getActionUpdateConfigurationSetSendingEnabledQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateConfigurationSetSendingEnabledQueryKey>
  >({
    queryKey: getActionUpdateConfigurationSetSendingEnabledQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetSendingEnabled'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateConfigurationSetSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateConfigurationSetSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateConfigurationSetSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetSendingEnabledQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateConfigurationSetSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateConfigurationSetSendingEnabledMutationKey() {
  return [
    '#Action=UpdateConfigurationSetSendingEnabled',
    '/#Action=UpdateConfigurationSetSendingEnabled',
    'POST',
  ] as const
}

export function getPostActionUpdateConfigurationSetSendingEnabledMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateConfigurationSetSendingEnabledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetSendingEnabled'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateConfigurationSetSendingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateConfigurationSetSendingEnabledMutationOptions<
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

export function getActionUpdateConfigurationSetTrackingOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetTrackingOptions',
    '/#Action=UpdateConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function getActionUpdateConfigurationSetTrackingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateConfigurationSetTrackingOptionsQueryKey>
  >({
    queryKey: getActionUpdateConfigurationSetTrackingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetTrackingOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateConfigurationSetTrackingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationSetTrackingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateConfigurationSetTrackingOptionsMutationKey() {
  return [
    '#Action=UpdateConfigurationSetTrackingOptions',
    '/#Action=UpdateConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function getPostActionUpdateConfigurationSetTrackingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateConfigurationSetTrackingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateConfigurationSetTrackingOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateConfigurationSetTrackingOptionsMutationOptions<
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

export function getActionUpdateCustomVerificationEmailTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateCustomVerificationEmailTemplate',
    '/#Action=UpdateCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function getActionUpdateCustomVerificationEmailTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateCustomVerificationEmailTemplateQueryKey>
  >({
    queryKey: getActionUpdateCustomVerificationEmailTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateCustomVerificationEmailTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateCustomVerificationEmailTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateCustomVerificationEmailTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateCustomVerificationEmailTemplateMutationKey() {
  return [
    '#Action=UpdateCustomVerificationEmailTemplate',
    '/#Action=UpdateCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function getPostActionUpdateCustomVerificationEmailTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateCustomVerificationEmailTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateCustomVerificationEmailTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateCustomVerificationEmailTemplateMutationOptions<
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

export function getActionUpdateReceiptRuleQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateReceiptRule', '/#Action=UpdateReceiptRule', keyArgs] as const
}

export function getActionUpdateReceiptRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateReceiptRuleQueryKey>
  >({
    queryKey: getActionUpdateReceiptRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateReceiptRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateReceiptRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateReceiptRuleMutationKey() {
  return ['#Action=UpdateReceiptRule', '/#Action=UpdateReceiptRule', 'POST'] as const
}

export function getPostActionUpdateReceiptRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateReceiptRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateReceiptRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateReceiptRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateTemplate', '/#Action=UpdateTemplate', keyArgs] as const
}

export function getActionUpdateTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateTemplateQueryKey>
  >({
    queryKey: getActionUpdateTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateTemplateMutationKey() {
  return ['#Action=UpdateTemplate', '/#Action=UpdateTemplate', 'POST'] as const
}

export function getPostActionUpdateTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateTemplate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateTemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionVerifyDomainDkimQueryKey(
  options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyDomainDkim', '/#Action=VerifyDomainDkim', keyArgs] as const
}

export function getActionVerifyDomainDkimQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionVerifyDomainDkimQueryKey>
  >({
    queryKey: getActionVerifyDomainDkimQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=VerifyDomainDkim'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionVerifyDomainDkim<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyDomainDkimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionVerifyDomainDkimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionVerifyDomainDkim<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyDomainDkimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionVerifyDomainDkimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionVerifyDomainDkimMutationKey() {
  return ['#Action=VerifyDomainDkim', '/#Action=VerifyDomainDkim', 'POST'] as const
}

export function getPostActionVerifyDomainDkimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionVerifyDomainDkimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=VerifyDomainDkim'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionVerifyDomainDkim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[0]
          options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionVerifyDomainDkimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionVerifyDomainIdentityQueryKey(
  options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyDomainIdentity', '/#Action=VerifyDomainIdentity', keyArgs] as const
}

export function getActionVerifyDomainIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionVerifyDomainIdentityQueryKey>
  >({
    queryKey: getActionVerifyDomainIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=VerifyDomainIdentity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionVerifyDomainIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyDomainIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionVerifyDomainIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionVerifyDomainIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyDomainIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionVerifyDomainIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionVerifyDomainIdentityMutationKey() {
  return ['#Action=VerifyDomainIdentity', '/#Action=VerifyDomainIdentity', 'POST'] as const
}

export function getPostActionVerifyDomainIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionVerifyDomainIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=VerifyDomainIdentity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionVerifyDomainIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[0]
          options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionVerifyDomainIdentityMutationOptions<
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

export function getActionVerifyEmailAddressQueryKey(
  options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyEmailAddress', '/#Action=VerifyEmailAddress', keyArgs] as const
}

export function getActionVerifyEmailAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionVerifyEmailAddressQueryKey>
  >({
    queryKey: getActionVerifyEmailAddressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=VerifyEmailAddress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionVerifyEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionVerifyEmailAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionVerifyEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionVerifyEmailAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionVerifyEmailAddressMutationKey() {
  return ['#Action=VerifyEmailAddress', '/#Action=VerifyEmailAddress', 'POST'] as const
}

export function getPostActionVerifyEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionVerifyEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=VerifyEmailAddress'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionVerifyEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[0]
          options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionVerifyEmailAddressMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionVerifyEmailIdentityQueryKey(
  options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyEmailIdentity', '/#Action=VerifyEmailIdentity', keyArgs] as const
}

export function getActionVerifyEmailIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionVerifyEmailIdentityQueryKey>
  >({
    queryKey: getActionVerifyEmailIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=VerifyEmailIdentity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionVerifyEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyEmailIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionVerifyEmailIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionVerifyEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionVerifyEmailIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionVerifyEmailIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionVerifyEmailIdentityMutationKey() {
  return ['#Action=VerifyEmailIdentity', '/#Action=VerifyEmailIdentity', 'POST'] as const
}

export function getPostActionVerifyEmailIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionVerifyEmailIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=VerifyEmailIdentity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionVerifyEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[0]
          options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionVerifyEmailIdentityMutationOptions<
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
