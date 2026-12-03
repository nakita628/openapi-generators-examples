import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createActionCloneReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCloneReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCloneReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCloneReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCloneReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateConfigurationSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionCreateConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateConfigurationSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateConfigurationSetEventDestination<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateConfigurationSetEventDestinationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionCreateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateConfigurationSetEventDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateConfigurationSetTrackingOptions<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateConfigurationSetTrackingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionCreateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateConfigurationSetTrackingOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateCustomVerificationEmailTemplate<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateCustomVerificationEmailTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionCreateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateCustomVerificationEmailTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateReceiptFilterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateReceiptFilterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCreateReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateReceiptFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateReceiptRuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCreateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateReceiptRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCreateReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionCreateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionCreateTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionCreateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteConfigurationSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteConfigurationSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteConfigurationSetEventDestination<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteConfigurationSetEventDestinationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteConfigurationSetEventDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteConfigurationSetTrackingOptions<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteConfigurationSetTrackingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteConfigurationSetTrackingOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteCustomVerificationEmailTemplate<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteCustomVerificationEmailTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteCustomVerificationEmailTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteIdentityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteIdentityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteIdentityPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteIdentityPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteReceiptFilter<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteReceiptFilterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteReceiptFilterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteReceiptFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteReceiptRuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteReceiptRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteReceiptRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDeleteTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDeleteVerifiedEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDeleteVerifiedEmailAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteVerifiedEmailAddressQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDeleteVerifiedEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteVerifiedEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDescribeActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeActiveReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDescribeActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeActiveReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDescribeConfigurationSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeConfigurationSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeConfigurationSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDescribeConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeConfigurationSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDescribeReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeReceiptRuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeReceiptRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionDescribeReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeReceiptRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionDescribeReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDescribeReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDescribeReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetAccountSendingEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetAccountSendingEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetCustomVerificationEmailTemplate<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetCustomVerificationEmailTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
            >[1]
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
    const mutationDefaults = getPostActionGetCustomVerificationEmailTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetIdentityDkimAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetIdentityDkimAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetIdentityDkimAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetIdentityDkimAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetIdentityDkimAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetIdentityMailFromDomainAttributes<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetIdentityMailFromDomainAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetIdentityMailFromDomainAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetIdentityMailFromDomainAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetIdentityMailFromDomainAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetIdentityNotificationAttributes<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetIdentityNotificationAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetIdentityNotificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetIdentityNotificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GetIdentityNotificationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetIdentityNotificationAttributes']['post']
            >[1]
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
    const mutationDefaults = getPostActionGetIdentityNotificationAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetIdentityPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetIdentityPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetIdentityVerificationAttributes<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetIdentityVerificationAttributesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionGetIdentityVerificationAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionGetIdentityVerificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=GetIdentityVerificationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetIdentityVerificationAttributes']['post']
            >[1]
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
    const mutationDefaults = getPostActionGetIdentityVerificationAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetSendQuota<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetSendQuotaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetSendQuotaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetSendQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetSendQuotaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetSendStatistics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetSendStatisticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetSendStatisticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetSendStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetSendStatisticsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListConfigurationSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListConfigurationSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListConfigurationSetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListCustomVerificationEmailTemplates<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListCustomVerificationEmailTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListCustomVerificationEmailTemplatesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionListCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListCustomVerificationEmailTemplatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListIdentities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListIdentitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListIdentitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListIdentities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListIdentitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListIdentityPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListIdentityPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListIdentityPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListReceiptFilters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListReceiptFiltersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListReceiptFiltersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListReceiptFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListReceiptFiltersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListReceiptRuleSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListReceiptRuleSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListReceiptRuleSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListReceiptRuleSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListReceiptRuleSetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionListTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionListTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionListVerifiedEmailAddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionListVerifiedEmailAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionListVerifiedEmailAddressesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionListVerifiedEmailAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionListVerifiedEmailAddressesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionPutConfigurationSetDeliveryOptions<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutConfigurationSetDeliveryOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionPutConfigurationSetDeliveryOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionPutConfigurationSetDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
            >[1]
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
    const mutationDefaults = getPostActionPutConfigurationSetDeliveryOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionPutIdentityPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionPutIdentityPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionPutIdentityPolicyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionPutIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionPutIdentityPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionReorderReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionReorderReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionReorderReceiptRuleSetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionReorderReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionReorderReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendBounce<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendBounceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSendBounceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionSendBounce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendBounceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendBulkTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendBulkTemplatedEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSendBulkTemplatedEmailQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSendBulkTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendBulkTemplatedEmailMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendCustomVerificationEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendCustomVerificationEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSendCustomVerificationEmailQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSendCustomVerificationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendCustomVerificationEmailMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSendEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionSendEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendRawEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendRawEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSendRawEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionSendRawEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendRawEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSendTemplatedEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSendTemplatedEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionSendTemplatedEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionSendTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSendTemplatedEmailMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetActiveReceiptRuleSet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetActiveReceiptRuleSetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetActiveReceiptRuleSetQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetActiveReceiptRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetIdentityDkimEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetIdentityDkimEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetIdentityDkimEnabledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetIdentityDkimEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetIdentityDkimEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetIdentityFeedbackForwardingEnabled<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetIdentityFeedbackForwardingEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetIdentityFeedbackForwardingEnabledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetIdentityFeedbackForwardingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetIdentityFeedbackForwardingEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetIdentityHeadersInNotificationsEnabled<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetIdentityHeadersInNotificationsEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetIdentityHeadersInNotificationsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetIdentityHeadersInNotificationsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetIdentityHeadersInNotificationsEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetIdentityMailFromDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetIdentityMailFromDomainQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetIdentityMailFromDomainQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetIdentityMailFromDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetIdentityMailFromDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetIdentityNotificationTopic<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetIdentityNotificationTopicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetIdentityNotificationTopicQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetIdentityNotificationTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetIdentityNotificationTopicMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionSetReceiptRulePosition<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionSetReceiptRulePositionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetReceiptRulePositionQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionSetReceiptRulePosition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetReceiptRulePositionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionTestRenderTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionTestRenderTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionTestRenderTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionTestRenderTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionTestRenderTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateAccountSendingEnabled<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateAccountSendingEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateAccountSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateAccountSendingEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateConfigurationSetEventDestination<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateConfigurationSetEventDestinationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateConfigurationSetEventDestinationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateConfigurationSetEventDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateConfigurationSetReputationMetricsEnabled<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateConfigurationSetReputationMetricsEnabledQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateConfigurationSetReputationMetricsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostActionUpdateConfigurationSetReputationMetricsEnabledMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateConfigurationSetSendingEnabled<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateConfigurationSetSendingEnabledQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateConfigurationSetSendingEnabledQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateConfigurationSetSendingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateConfigurationSetSendingEnabledMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateConfigurationSetTrackingOptions<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateConfigurationSetTrackingOptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateConfigurationSetTrackingOptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateConfigurationSetTrackingOptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateCustomVerificationEmailTemplate<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateCustomVerificationEmailTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionUpdateCustomVerificationEmailTemplateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionUpdateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateCustomVerificationEmailTemplateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateReceiptRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateReceiptRuleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUpdateReceiptRuleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionUpdateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateReceiptRuleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionUpdateTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionUpdateTemplateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionUpdateTemplateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionUpdateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionUpdateTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionVerifyDomainDkim<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionVerifyDomainDkimQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionVerifyDomainDkimQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionVerifyDomainDkim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionVerifyDomainDkimMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionVerifyDomainIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionVerifyDomainIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionVerifyDomainIdentityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionVerifyDomainIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionVerifyDomainIdentityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionVerifyEmailAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionVerifyEmailAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionVerifyEmailAddressQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionVerifyEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionVerifyEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionVerifyEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionVerifyEmailIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionVerifyEmailIdentityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionVerifyEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionVerifyEmailIdentityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
