import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetActionCloneReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CloneReceiptRuleSet', '/#Action=CloneReceiptRuleSet', keyArgs] as const
}

export function useGetActionCloneReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCloneReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CloneReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCloneReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCloneReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CloneReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCloneReceiptRuleSetKey() {
  return ['#Action=CloneReceiptRuleSet', '/#Action=CloneReceiptRuleSet', 'POST'] as const
}

export function usePostActionCloneReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCloneReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CloneReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=CloneReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CloneReceiptRuleSet'].post(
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

export function getGetActionCreateConfigurationSetKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateConfigurationSet', '/#Action=CreateConfigurationSet', keyArgs] as const
}

export function useGetActionCreateConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateConfigurationSetKey() {
  return ['#Action=CreateConfigurationSet', '/#Action=CreateConfigurationSet', 'POST'] as const
}

export function usePostActionCreateConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateConfigurationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateConfigurationSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateConfigurationSet'].post(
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

export function getGetActionCreateConfigurationSetEventDestinationKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateConfigurationSetEventDestination',
    '/#Action=CreateConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function useGetActionCreateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateConfigurationSetEventDestinationKey() {
  return [
    '#Action=CreateConfigurationSetEventDestination',
    '/#Action=CreateConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function usePostActionCreateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateConfigurationSetEventDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetEventDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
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
              (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=CreateConfigurationSetEventDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateConfigurationSetEventDestination'].post(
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

export function getGetActionCreateConfigurationSetTrackingOptionsKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateConfigurationSetTrackingOptions',
    '/#Action=CreateConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function useGetActionCreateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateConfigurationSetTrackingOptionsKey() {
  return [
    '#Action=CreateConfigurationSetTrackingOptions',
    '/#Action=CreateConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function usePostActionCreateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateConfigurationSetTrackingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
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
              (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=CreateConfigurationSetTrackingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateConfigurationSetTrackingOptions'].post(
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

export function getGetActionCreateCustomVerificationEmailTemplateKey(
  options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateCustomVerificationEmailTemplate',
    '/#Action=CreateCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function useGetActionCreateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateCustomVerificationEmailTemplateKey() {
  return [
    '#Action=CreateCustomVerificationEmailTemplate',
    '/#Action=CreateCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function usePostActionCreateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateCustomVerificationEmailTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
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
              (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=CreateCustomVerificationEmailTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateCustomVerificationEmailTemplate'].post(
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

export function getGetActionCreateReceiptFilterKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptFilter', '/#Action=CreateReceiptFilter', keyArgs] as const
}

export function useGetActionCreateReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptFilterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptFilter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptFilterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptFilter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateReceiptFilterKey() {
  return ['#Action=CreateReceiptFilter', '/#Action=CreateReceiptFilter', 'POST'] as const
}

export function usePostActionCreateReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateReceiptFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptFilter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateReceiptFilter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateReceiptFilter'].post(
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

export function getGetActionCreateReceiptRuleKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptRule', '/#Action=CreateReceiptRule', keyArgs] as const
}

export function useGetActionCreateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateReceiptRuleKey() {
  return ['#Action=CreateReceiptRule', '/#Action=CreateReceiptRule', 'POST'] as const
}

export function usePostActionCreateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateReceiptRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateReceiptRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateReceiptRule'].post(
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

export function getGetActionCreateReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateReceiptRuleSet', '/#Action=CreateReceiptRuleSet', keyArgs] as const
}

export function useGetActionCreateReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateReceiptRuleSetKey() {
  return ['#Action=CreateReceiptRuleSet', '/#Action=CreateReceiptRuleSet', 'POST'] as const
}

export function usePostActionCreateReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateReceiptRuleSet'].post(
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

export function getGetActionCreateTemplateKey(
  options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTemplate', '/#Action=CreateTemplate', keyArgs] as const
}

export function useGetActionCreateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateTemplateKey() {
  return ['#Action=CreateTemplate', '/#Action=CreateTemplate', 'POST'] as const
}

export function usePostActionCreateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateTemplate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteConfigurationSetKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteConfigurationSet', '/#Action=DeleteConfigurationSet', keyArgs] as const
}

export function useGetActionDeleteConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteConfigurationSetKey() {
  return ['#Action=DeleteConfigurationSet', '/#Action=DeleteConfigurationSet', 'POST'] as const
}

export function usePostActionDeleteConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteConfigurationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteConfigurationSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteConfigurationSet'].post(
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

export function getGetActionDeleteConfigurationSetEventDestinationKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteConfigurationSetEventDestination',
    '/#Action=DeleteConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function useGetActionDeleteConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteConfigurationSetEventDestinationKey() {
  return [
    '#Action=DeleteConfigurationSetEventDestination',
    '/#Action=DeleteConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function usePostActionDeleteConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteConfigurationSetEventDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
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
              (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DeleteConfigurationSetEventDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteConfigurationSetEventDestination'].post(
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

export function getGetActionDeleteConfigurationSetTrackingOptionsKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteConfigurationSetTrackingOptions',
    '/#Action=DeleteConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function useGetActionDeleteConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteConfigurationSetTrackingOptionsKey() {
  return [
    '#Action=DeleteConfigurationSetTrackingOptions',
    '/#Action=DeleteConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function usePostActionDeleteConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteConfigurationSetTrackingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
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
              (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DeleteConfigurationSetTrackingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteConfigurationSetTrackingOptions'].post(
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

export function getGetActionDeleteCustomVerificationEmailTemplateKey(
  options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteCustomVerificationEmailTemplate',
    '/#Action=DeleteCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function useGetActionDeleteCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteCustomVerificationEmailTemplateKey() {
  return [
    '#Action=DeleteCustomVerificationEmailTemplate',
    '/#Action=DeleteCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function usePostActionDeleteCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteCustomVerificationEmailTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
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
              (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DeleteCustomVerificationEmailTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteCustomVerificationEmailTemplate'].post(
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

export function getGetActionDeleteIdentityKey(
  options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteIdentity', '/#Action=DeleteIdentity', keyArgs] as const
}

export function useGetActionDeleteIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteIdentityKey() {
  return ['#Action=DeleteIdentity', '/#Action=DeleteIdentity', 'POST'] as const
}

export function usePostActionDeleteIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteIdentity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteIdentity'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteIdentityPolicyKey(
  options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteIdentityPolicy', '/#Action=DeleteIdentityPolicy', keyArgs] as const
}

export function useGetActionDeleteIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteIdentityPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteIdentityPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteIdentityPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteIdentityPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteIdentityPolicyKey() {
  return ['#Action=DeleteIdentityPolicy', '/#Action=DeleteIdentityPolicy', 'POST'] as const
}

export function usePostActionDeleteIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteIdentityPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteIdentityPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteIdentityPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteIdentityPolicy'].post(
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

export function getGetActionDeleteReceiptFilterKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptFilter', '/#Action=DeleteReceiptFilter', keyArgs] as const
}

export function useGetActionDeleteReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptFilterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptFilter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptFilterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptFilter'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteReceiptFilterKey() {
  return ['#Action=DeleteReceiptFilter', '/#Action=DeleteReceiptFilter', 'POST'] as const
}

export function usePostActionDeleteReceiptFilter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteReceiptFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptFilter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteReceiptFilter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteReceiptFilter'].post(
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

export function getGetActionDeleteReceiptRuleKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptRule', '/#Action=DeleteReceiptRule', keyArgs] as const
}

export function useGetActionDeleteReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteReceiptRuleKey() {
  return ['#Action=DeleteReceiptRule', '/#Action=DeleteReceiptRule', 'POST'] as const
}

export function usePostActionDeleteReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteReceiptRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteReceiptRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteReceiptRule'].post(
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

export function getGetActionDeleteReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteReceiptRuleSet', '/#Action=DeleteReceiptRuleSet', keyArgs] as const
}

export function useGetActionDeleteReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteReceiptRuleSetKey() {
  return ['#Action=DeleteReceiptRuleSet', '/#Action=DeleteReceiptRuleSet', 'POST'] as const
}

export function usePostActionDeleteReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteReceiptRuleSet'].post(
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

export function getGetActionDeleteTemplateKey(
  options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTemplate', '/#Action=DeleteTemplate', keyArgs] as const
}

export function useGetActionDeleteTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteTemplateKey() {
  return ['#Action=DeleteTemplate', '/#Action=DeleteTemplate', 'POST'] as const
}

export function usePostActionDeleteTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteTemplate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteVerifiedEmailAddressKey(
  options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteVerifiedEmailAddress',
    '/#Action=DeleteVerifiedEmailAddress',
    keyArgs,
  ] as const
}

export function useGetActionDeleteVerifiedEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteVerifiedEmailAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteVerifiedEmailAddress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteVerifiedEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteVerifiedEmailAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteVerifiedEmailAddress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteVerifiedEmailAddressKey() {
  return [
    '#Action=DeleteVerifiedEmailAddress',
    '/#Action=DeleteVerifiedEmailAddress',
    'POST',
  ] as const
}

export function usePostActionDeleteVerifiedEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteVerifiedEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteVerifiedEmailAddress']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteVerifiedEmailAddress'].post(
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

export function getGetActionDescribeActiveReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeActiveReceiptRuleSet',
    '/#Action=DescribeActiveReceiptRuleSet',
    keyArgs,
  ] as const
}

export function useGetActionDescribeActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeActiveReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeActiveReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeActiveReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeActiveReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeActiveReceiptRuleSetKey() {
  return [
    '#Action=DescribeActiveReceiptRuleSet',
    '/#Action=DescribeActiveReceiptRuleSet',
    'POST',
  ] as const
}

export function usePostActionDescribeActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeActiveReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeActiveReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeActiveReceiptRuleSet'].post(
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

export function getGetActionDescribeConfigurationSetKey(
  options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeConfigurationSet', '/#Action=DescribeConfigurationSet', keyArgs] as const
}

export function useGetActionDescribeConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeConfigurationSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeConfigurationSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeConfigurationSetKey() {
  return ['#Action=DescribeConfigurationSet', '/#Action=DescribeConfigurationSet', 'POST'] as const
}

export function usePostActionDescribeConfigurationSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeConfigurationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeConfigurationSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeConfigurationSet'].post(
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

export function getGetActionDescribeReceiptRuleKey(
  options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReceiptRule', '/#Action=DescribeReceiptRule', keyArgs] as const
}

export function useGetActionDescribeReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeReceiptRuleKey() {
  return ['#Action=DescribeReceiptRule', '/#Action=DescribeReceiptRule', 'POST'] as const
}

export function usePostActionDescribeReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeReceiptRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReceiptRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeReceiptRule'].post(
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

export function getGetActionDescribeReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReceiptRuleSet', '/#Action=DescribeReceiptRuleSet', keyArgs] as const
}

export function useGetActionDescribeReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeReceiptRuleSetKey() {
  return ['#Action=DescribeReceiptRuleSet', '/#Action=DescribeReceiptRuleSet', 'POST'] as const
}

export function usePostActionDescribeReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeReceiptRuleSet'].post(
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

export function getGetActionGetAccountSendingEnabledKey(
  options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccountSendingEnabled', '/#Action=GetAccountSendingEnabled', keyArgs] as const
}

export function useGetActionGetAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetAccountSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetAccountSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetAccountSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetAccountSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetAccountSendingEnabledKey() {
  return ['#Action=GetAccountSendingEnabled', '/#Action=GetAccountSendingEnabled', 'POST'] as const
}

export function usePostActionGetAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetAccountSendingEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetAccountSendingEnabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetAccountSendingEnabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetAccountSendingEnabled'].post(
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

export function getGetActionGetCustomVerificationEmailTemplateKey(
  options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetCustomVerificationEmailTemplate',
    '/#Action=GetCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function useGetActionGetCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetCustomVerificationEmailTemplateKey() {
  return [
    '#Action=GetCustomVerificationEmailTemplate',
    '/#Action=GetCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function usePostActionGetCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetCustomVerificationEmailTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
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
              (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetCustomVerificationEmailTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetCustomVerificationEmailTemplate'].post(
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

export function getGetActionGetIdentityDkimAttributesKey(
  options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityDkimAttributes',
    '/#Action=GetIdentityDkimAttributes',
    keyArgs,
  ] as const
}

export function useGetActionGetIdentityDkimAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityDkimAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetIdentityDkimAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetIdentityDkimAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityDkimAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetIdentityDkimAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetIdentityDkimAttributesKey() {
  return [
    '#Action=GetIdentityDkimAttributes',
    '/#Action=GetIdentityDkimAttributes',
    'POST',
  ] as const
}

export function usePostActionGetIdentityDkimAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetIdentityDkimAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetIdentityDkimAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetIdentityDkimAttributes'].post(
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

export function getGetActionGetIdentityMailFromDomainAttributesKey(
  options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityMailFromDomainAttributes',
    '/#Action=GetIdentityMailFromDomainAttributes',
    keyArgs,
  ] as const
}

export function useGetActionGetIdentityMailFromDomainAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityMailFromDomainAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityMailFromDomainAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetIdentityMailFromDomainAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityMailFromDomainAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityMailFromDomainAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetIdentityMailFromDomainAttributesKey() {
  return [
    '#Action=GetIdentityMailFromDomainAttributes',
    '/#Action=GetIdentityMailFromDomainAttributes',
    'POST',
  ] as const
}

export function usePostActionGetIdentityMailFromDomainAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetIdentityMailFromDomainAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']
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
              (typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetIdentityMailFromDomainAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetIdentityMailFromDomainAttributes'].post(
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

export function getGetActionGetIdentityNotificationAttributesKey(
  options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityNotificationAttributes',
    '/#Action=GetIdentityNotificationAttributes',
    keyArgs,
  ] as const
}

export function useGetActionGetIdentityNotificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityNotificationAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityNotificationAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetIdentityNotificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityNotificationAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityNotificationAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetIdentityNotificationAttributesKey() {
  return [
    '#Action=GetIdentityNotificationAttributes',
    '/#Action=GetIdentityNotificationAttributes',
    'POST',
  ] as const
}

export function usePostActionGetIdentityNotificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetIdentityNotificationAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetIdentityNotificationAttributes']['post']>[1]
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
              (typeof client)['#Action=GetIdentityNotificationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetIdentityNotificationAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetIdentityNotificationAttributes'].post(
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

export function getGetActionGetIdentityPoliciesKey(
  options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetIdentityPolicies', '/#Action=GetIdentityPolicies', keyArgs] as const
}

export function useGetActionGetIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetIdentityPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetIdentityPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetIdentityPoliciesKey() {
  return ['#Action=GetIdentityPolicies', '/#Action=GetIdentityPolicies', 'POST'] as const
}

export function usePostActionGetIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetIdentityPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityPolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetIdentityPolicies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetIdentityPolicies'].post(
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

export function getGetActionGetIdentityVerificationAttributesKey(
  options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetIdentityVerificationAttributes',
    '/#Action=GetIdentityVerificationAttributes',
    keyArgs,
  ] as const
}

export function useGetActionGetIdentityVerificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityVerificationAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityVerificationAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetIdentityVerificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetIdentityVerificationAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetIdentityVerificationAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetIdentityVerificationAttributesKey() {
  return [
    '#Action=GetIdentityVerificationAttributes',
    '/#Action=GetIdentityVerificationAttributes',
    'POST',
  ] as const
}

export function usePostActionGetIdentityVerificationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetIdentityVerificationAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetIdentityVerificationAttributes']['post']>[1]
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
              (typeof client)['#Action=GetIdentityVerificationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetIdentityVerificationAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetIdentityVerificationAttributes'].post(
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

export function getGetActionGetSendQuotaKey(
  options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSendQuota', '/#Action=GetSendQuota', keyArgs] as const
}

export function useGetActionGetSendQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetSendQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetSendQuota'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetSendQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetSendQuota']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetSendQuotaKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetSendQuota'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetSendQuotaKey() {
  return ['#Action=GetSendQuota', '/#Action=GetSendQuota', 'POST'] as const
}

export function usePostActionGetSendQuota<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetSendQuotaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendQuota']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetSendQuota']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetSendQuota'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionGetSendStatisticsKey(
  options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSendStatistics', '/#Action=GetSendStatistics', keyArgs] as const
}

export function useGetActionGetSendStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetSendStatisticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetSendStatistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetSendStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetSendStatistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetSendStatisticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetSendStatistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetSendStatisticsKey() {
  return ['#Action=GetSendStatistics', '/#Action=GetSendStatistics', 'POST'] as const
}

export function usePostActionGetSendStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetSendStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetSendStatistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetSendStatistics']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetSendStatistics'].post(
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

export function getGetActionGetTemplateKey(
  options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetTemplate', '/#Action=GetTemplate', keyArgs] as const
}

export function useGetActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetTemplateKey() {
  return ['#Action=GetTemplate', '/#Action=GetTemplate', 'POST'] as const
}

export function usePostActionGetTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetTemplate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionListConfigurationSetsKey(
  options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListConfigurationSets', '/#Action=ListConfigurationSets', keyArgs] as const
}

export function useGetActionListConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListConfigurationSets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListConfigurationSets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListConfigurationSets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListConfigurationSetsKey() {
  return ['#Action=ListConfigurationSets', '/#Action=ListConfigurationSets', 'POST'] as const
}

export function usePostActionListConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListConfigurationSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListConfigurationSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListConfigurationSets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListConfigurationSets'].post(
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

export function getGetActionListCustomVerificationEmailTemplatesKey(
  options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListCustomVerificationEmailTemplates',
    '/#Action=ListCustomVerificationEmailTemplates',
    keyArgs,
  ] as const
}

export function useGetActionListCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListCustomVerificationEmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ListCustomVerificationEmailTemplates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListCustomVerificationEmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ListCustomVerificationEmailTemplates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListCustomVerificationEmailTemplatesKey() {
  return [
    '#Action=ListCustomVerificationEmailTemplates',
    '/#Action=ListCustomVerificationEmailTemplates',
    'POST',
  ] as const
}

export function usePostActionListCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListCustomVerificationEmailTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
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
              (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=ListCustomVerificationEmailTemplates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListCustomVerificationEmailTemplates'].post(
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

export function getGetActionListIdentitiesKey(
  options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListIdentities', '/#Action=ListIdentities', keyArgs] as const
}

export function useGetActionListIdentities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListIdentities'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListIdentities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListIdentities']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListIdentities'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListIdentitiesKey() {
  return ['#Action=ListIdentities', '/#Action=ListIdentities', 'POST'] as const
}

export function usePostActionListIdentities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListIdentities']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListIdentities']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListIdentities']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListIdentities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListIdentities']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListIdentities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListIdentities'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionListIdentityPoliciesKey(
  options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListIdentityPolicies', '/#Action=ListIdentityPolicies', keyArgs] as const
}

export function useGetActionListIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListIdentityPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListIdentityPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListIdentityPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListIdentityPolicies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListIdentityPoliciesKey() {
  return ['#Action=ListIdentityPolicies', '/#Action=ListIdentityPolicies', 'POST'] as const
}

export function usePostActionListIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListIdentityPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListIdentityPolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListIdentityPolicies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListIdentityPolicies'].post(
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

export function getGetActionListReceiptFiltersKey(
  options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListReceiptFilters', '/#Action=ListReceiptFilters', keyArgs] as const
}

export function useGetActionListReceiptFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListReceiptFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListReceiptFilters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListReceiptFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListReceiptFilters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListReceiptFiltersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListReceiptFilters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListReceiptFiltersKey() {
  return ['#Action=ListReceiptFilters', '/#Action=ListReceiptFilters', 'POST'] as const
}

export function usePostActionListReceiptFilters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListReceiptFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptFilters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListReceiptFilters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListReceiptFilters'].post(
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

export function getGetActionListReceiptRuleSetsKey(
  options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListReceiptRuleSets', '/#Action=ListReceiptRuleSets', keyArgs] as const
}

export function useGetActionListReceiptRuleSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListReceiptRuleSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListReceiptRuleSets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListReceiptRuleSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListReceiptRuleSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListReceiptRuleSets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListReceiptRuleSetsKey() {
  return ['#Action=ListReceiptRuleSets', '/#Action=ListReceiptRuleSets', 'POST'] as const
}

export function usePostActionListReceiptRuleSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListReceiptRuleSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListReceiptRuleSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListReceiptRuleSets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListReceiptRuleSets'].post(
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

export function getGetActionListTemplatesKey(
  options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTemplates', '/#Action=ListTemplates', keyArgs] as const
}

export function useGetActionListTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListTemplates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListTemplates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ListTemplates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListTemplatesKey() {
  return ['#Action=ListTemplates', '/#Action=ListTemplates', 'POST'] as const
}

export function usePostActionListTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ListTemplates']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTemplates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListTemplates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ListTemplates']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListTemplates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ListTemplates']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListTemplates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListTemplates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionListVerifiedEmailAddressesKey(
  options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListVerifiedEmailAddresses',
    '/#Action=ListVerifiedEmailAddresses',
    keyArgs,
  ] as const
}

export function useGetActionListVerifiedEmailAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListVerifiedEmailAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ListVerifiedEmailAddresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionListVerifiedEmailAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionListVerifiedEmailAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ListVerifiedEmailAddresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionListVerifiedEmailAddressesKey() {
  return [
    '#Action=ListVerifiedEmailAddresses',
    '/#Action=ListVerifiedEmailAddresses',
    'POST',
  ] as const
}

export function usePostActionListVerifiedEmailAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionListVerifiedEmailAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[0]
        options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[0]
            options: Parameters<(typeof client)['#Action=ListVerifiedEmailAddresses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ListVerifiedEmailAddresses'].post(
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

export function getGetActionPutConfigurationSetDeliveryOptionsKey(
  options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PutConfigurationSetDeliveryOptions',
    '/#Action=PutConfigurationSetDeliveryOptions',
    keyArgs,
  ] as const
}

export function useGetActionPutConfigurationSetDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPutConfigurationSetDeliveryOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=PutConfigurationSetDeliveryOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionPutConfigurationSetDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPutConfigurationSetDeliveryOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=PutConfigurationSetDeliveryOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionPutConfigurationSetDeliveryOptionsKey() {
  return [
    '#Action=PutConfigurationSetDeliveryOptions',
    '/#Action=PutConfigurationSetDeliveryOptions',
    'POST',
  ] as const
}

export function usePostActionPutConfigurationSetDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionPutConfigurationSetDeliveryOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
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
              (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=PutConfigurationSetDeliveryOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=PutConfigurationSetDeliveryOptions'].post(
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

export function getGetActionPutIdentityPolicyKey(
  options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PutIdentityPolicy', '/#Action=PutIdentityPolicy', keyArgs] as const
}

export function useGetActionPutIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPutIdentityPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=PutIdentityPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionPutIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPutIdentityPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=PutIdentityPolicy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionPutIdentityPolicyKey() {
  return ['#Action=PutIdentityPolicy', '/#Action=PutIdentityPolicy', 'POST'] as const
}

export function usePostActionPutIdentityPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionPutIdentityPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PutIdentityPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[0]
        options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[0]
            options: Parameters<(typeof client)['#Action=PutIdentityPolicy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=PutIdentityPolicy'].post(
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

export function getGetActionReorderReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ReorderReceiptRuleSet', '/#Action=ReorderReceiptRuleSet', keyArgs] as const
}

export function useGetActionReorderReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionReorderReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ReorderReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionReorderReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionReorderReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ReorderReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionReorderReceiptRuleSetKey() {
  return ['#Action=ReorderReceiptRuleSet', '/#Action=ReorderReceiptRuleSet', 'POST'] as const
}

export function usePostActionReorderReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionReorderReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=ReorderReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ReorderReceiptRuleSet'].post(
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

export function getGetActionSendBounceKey(
  options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendBounce', '/#Action=SendBounce', keyArgs] as const
}

export function useGetActionSendBounce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendBounceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendBounce'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendBounce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendBounce']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendBounceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBounce']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendBounce'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendBounceKey() {
  return ['#Action=SendBounce', '/#Action=SendBounce', 'POST'] as const
}

export function usePostActionSendBounce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendBounce']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendBounce']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendBounceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBounce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendBounce']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendBounce']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendBounce']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendBounce']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendBounce'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSendBulkTemplatedEmailKey(
  options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendBulkTemplatedEmail', '/#Action=SendBulkTemplatedEmail', keyArgs] as const
}

export function useGetActionSendBulkTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendBulkTemplatedEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendBulkTemplatedEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendBulkTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendBulkTemplatedEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendBulkTemplatedEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendBulkTemplatedEmailKey() {
  return ['#Action=SendBulkTemplatedEmail', '/#Action=SendBulkTemplatedEmail', 'POST'] as const
}

export function usePostActionSendBulkTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendBulkTemplatedEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendBulkTemplatedEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendBulkTemplatedEmail'].post(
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

export function getGetActionSendCustomVerificationEmailKey(
  options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SendCustomVerificationEmail',
    '/#Action=SendCustomVerificationEmail',
    keyArgs,
  ] as const
}

export function useGetActionSendCustomVerificationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendCustomVerificationEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SendCustomVerificationEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendCustomVerificationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendCustomVerificationEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SendCustomVerificationEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendCustomVerificationEmailKey() {
  return [
    '#Action=SendCustomVerificationEmail',
    '/#Action=SendCustomVerificationEmail',
    'POST',
  ] as const
}

export function usePostActionSendCustomVerificationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendCustomVerificationEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendCustomVerificationEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendCustomVerificationEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendCustomVerificationEmail'].post(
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

export function getGetActionSendEmailKey(
  options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendEmail', '/#Action=SendEmail', keyArgs] as const
}

export function useGetActionSendEmail<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendEmail<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendEmailKey() {
  return ['#Action=SendEmail', '/#Action=SendEmail', 'POST'] as const
}

export function usePostActionSendEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendEmail']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendEmail']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendEmail'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSendRawEmailKey(
  options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendRawEmail', '/#Action=SendRawEmail', keyArgs] as const
}

export function useGetActionSendRawEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendRawEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendRawEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendRawEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendRawEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendRawEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendRawEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendRawEmailKey() {
  return ['#Action=SendRawEmail', '/#Action=SendRawEmail', 'POST'] as const
}

export function usePostActionSendRawEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendRawEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendRawEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendRawEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendRawEmail'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSendTemplatedEmailKey(
  options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SendTemplatedEmail', '/#Action=SendTemplatedEmail', keyArgs] as const
}

export function useGetActionSendTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendTemplatedEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendTemplatedEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSendTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSendTemplatedEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SendTemplatedEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSendTemplatedEmailKey() {
  return ['#Action=SendTemplatedEmail', '/#Action=SendTemplatedEmail', 'POST'] as const
}

export function usePostActionSendTemplatedEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[0]
      options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSendTemplatedEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SendTemplatedEmail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[0]
        options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[0]
            options: Parameters<(typeof client)['#Action=SendTemplatedEmail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SendTemplatedEmail'].post(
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

export function getGetActionSetActiveReceiptRuleSetKey(
  options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetActiveReceiptRuleSet', '/#Action=SetActiveReceiptRuleSet', keyArgs] as const
}

export function useGetActionSetActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetActiveReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetActiveReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetActiveReceiptRuleSetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetActiveReceiptRuleSet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetActiveReceiptRuleSetKey() {
  return ['#Action=SetActiveReceiptRuleSet', '/#Action=SetActiveReceiptRuleSet', 'POST'] as const
}

export function usePostActionSetActiveReceiptRuleSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetActiveReceiptRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetActiveReceiptRuleSet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetActiveReceiptRuleSet'].post(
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

export function getGetActionSetIdentityDkimEnabledKey(
  options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetIdentityDkimEnabled', '/#Action=SetIdentityDkimEnabled', keyArgs] as const
}

export function useGetActionSetIdentityDkimEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityDkimEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetIdentityDkimEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetIdentityDkimEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityDkimEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetIdentityDkimEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetIdentityDkimEnabledKey() {
  return ['#Action=SetIdentityDkimEnabled', '/#Action=SetIdentityDkimEnabled', 'POST'] as const
}

export function usePostActionSetIdentityDkimEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetIdentityDkimEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetIdentityDkimEnabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetIdentityDkimEnabled'].post(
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

export function getGetActionSetIdentityFeedbackForwardingEnabledKey(
  options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityFeedbackForwardingEnabled',
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    keyArgs,
  ] as const
}

export function useGetActionSetIdentityFeedbackForwardingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityFeedbackForwardingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityFeedbackForwardingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetIdentityFeedbackForwardingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityFeedbackForwardingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityFeedbackForwardingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetIdentityFeedbackForwardingEnabledKey() {
  return [
    '#Action=SetIdentityFeedbackForwardingEnabled',
    '/#Action=SetIdentityFeedbackForwardingEnabled',
    'POST',
  ] as const
}

export function usePostActionSetIdentityFeedbackForwardingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetIdentityFeedbackForwardingEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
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
              (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetIdentityFeedbackForwardingEnabled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetIdentityFeedbackForwardingEnabled'].post(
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

export function getGetActionSetIdentityHeadersInNotificationsEnabledKey(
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

export function useGetActionSetIdentityHeadersInNotificationsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityHeadersInNotificationsEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityHeadersInNotificationsEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetIdentityHeadersInNotificationsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityHeadersInNotificationsEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityHeadersInNotificationsEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetIdentityHeadersInNotificationsEnabledKey() {
  return [
    '#Action=SetIdentityHeadersInNotificationsEnabled',
    '/#Action=SetIdentityHeadersInNotificationsEnabled',
    'POST',
  ] as const
}

export function usePostActionSetIdentityHeadersInNotificationsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetIdentityHeadersInNotificationsEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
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
              (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=SetIdentityHeadersInNotificationsEnabled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Action=SetIdentityHeadersInNotificationsEnabled'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionSetIdentityMailFromDomainKey(
  options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityMailFromDomain',
    '/#Action=SetIdentityMailFromDomain',
    keyArgs,
  ] as const
}

export function useGetActionSetIdentityMailFromDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityMailFromDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetIdentityMailFromDomain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetIdentityMailFromDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityMailFromDomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetIdentityMailFromDomain'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetIdentityMailFromDomainKey() {
  return [
    '#Action=SetIdentityMailFromDomain',
    '/#Action=SetIdentityMailFromDomain',
    'POST',
  ] as const
}

export function usePostActionSetIdentityMailFromDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetIdentityMailFromDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetIdentityMailFromDomain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetIdentityMailFromDomain'].post(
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

export function getGetActionSetIdentityNotificationTopicKey(
  options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetIdentityNotificationTopic',
    '/#Action=SetIdentityNotificationTopic',
    keyArgs,
  ] as const
}

export function useGetActionSetIdentityNotificationTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityNotificationTopicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityNotificationTopic'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetIdentityNotificationTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetIdentityNotificationTopicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=SetIdentityNotificationTopic'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetIdentityNotificationTopicKey() {
  return [
    '#Action=SetIdentityNotificationTopic',
    '/#Action=SetIdentityNotificationTopic',
    'POST',
  ] as const
}

export function usePostActionSetIdentityNotificationTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetIdentityNotificationTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetIdentityNotificationTopic']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetIdentityNotificationTopic'].post(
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

export function getGetActionSetReceiptRulePositionKey(
  options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetReceiptRulePosition', '/#Action=SetReceiptRulePosition', keyArgs] as const
}

export function useGetActionSetReceiptRulePosition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetReceiptRulePositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetReceiptRulePosition'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionSetReceiptRulePosition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionSetReceiptRulePositionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=SetReceiptRulePosition'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionSetReceiptRulePositionKey() {
  return ['#Action=SetReceiptRulePosition', '/#Action=SetReceiptRulePosition', 'POST'] as const
}

export function usePostActionSetReceiptRulePosition<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionSetReceiptRulePositionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=SetReceiptRulePosition']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[0]
        options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[0]
            options: Parameters<(typeof client)['#Action=SetReceiptRulePosition']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=SetReceiptRulePosition'].post(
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

export function getGetActionTestRenderTemplateKey(
  options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TestRenderTemplate', '/#Action=TestRenderTemplate', keyArgs] as const
}

export function useGetActionTestRenderTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionTestRenderTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=TestRenderTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionTestRenderTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=TestRenderTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionTestRenderTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=TestRenderTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionTestRenderTemplateKey() {
  return ['#Action=TestRenderTemplate', '/#Action=TestRenderTemplate', 'POST'] as const
}

export function usePostActionTestRenderTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionTestRenderTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=TestRenderTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[0]
        options: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=TestRenderTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=TestRenderTemplate'].post(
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

export function getGetActionUpdateAccountSendingEnabledKey(
  options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateAccountSendingEnabled',
    '/#Action=UpdateAccountSendingEnabled',
    keyArgs,
  ] as const
}

export function useGetActionUpdateAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateAccountSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateAccountSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateAccountSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateAccountSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateAccountSendingEnabledKey() {
  return [
    '#Action=UpdateAccountSendingEnabled',
    '/#Action=UpdateAccountSendingEnabled',
    'POST',
  ] as const
}

export function usePostActionUpdateAccountSendingEnabled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateAccountSendingEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[0]
        options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateAccountSendingEnabled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateAccountSendingEnabled'].post(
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

export function getGetActionUpdateConfigurationSetEventDestinationKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetEventDestination',
    '/#Action=UpdateConfigurationSetEventDestination',
    keyArgs,
  ] as const
}

export function useGetActionUpdateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetEventDestinationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetEventDestination'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateConfigurationSetEventDestinationKey() {
  return [
    '#Action=UpdateConfigurationSetEventDestination',
    '/#Action=UpdateConfigurationSetEventDestination',
    'POST',
  ] as const
}

export function usePostActionUpdateConfigurationSetEventDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateConfigurationSetEventDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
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
              (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=UpdateConfigurationSetEventDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateConfigurationSetEventDestination'].post(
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

export function getGetActionUpdateConfigurationSetReputationMetricsEnabledKey(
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

export function useGetActionUpdateConfigurationSetReputationMetricsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetReputationMetricsEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetReputationMetricsEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateConfigurationSetReputationMetricsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetReputationMetricsEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetReputationMetricsEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateConfigurationSetReputationMetricsEnabledKey() {
  return [
    '#Action=UpdateConfigurationSetReputationMetricsEnabled',
    '/#Action=UpdateConfigurationSetReputationMetricsEnabled',
    'POST',
  ] as const
}

export function usePostActionUpdateConfigurationSetReputationMetricsEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateConfigurationSetReputationMetricsEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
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
              (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=UpdateConfigurationSetReputationMetricsEnabled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Action=UpdateConfigurationSetReputationMetricsEnabled'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionUpdateConfigurationSetSendingEnabledKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetSendingEnabled',
    '/#Action=UpdateConfigurationSetSendingEnabled',
    keyArgs,
  ] as const
}

export function useGetActionUpdateConfigurationSetSendingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateConfigurationSetSendingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetSendingEnabledKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetSendingEnabled'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateConfigurationSetSendingEnabledKey() {
  return [
    '#Action=UpdateConfigurationSetSendingEnabled',
    '/#Action=UpdateConfigurationSetSendingEnabled',
    'POST',
  ] as const
}

export function usePostActionUpdateConfigurationSetSendingEnabled<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateConfigurationSetSendingEnabledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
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
              (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=UpdateConfigurationSetSendingEnabled']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateConfigurationSetSendingEnabled'].post(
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

export function getGetActionUpdateConfigurationSetTrackingOptionsKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationSetTrackingOptions',
    '/#Action=UpdateConfigurationSetTrackingOptions',
    keyArgs,
  ] as const
}

export function useGetActionUpdateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateConfigurationSetTrackingOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateConfigurationSetTrackingOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateConfigurationSetTrackingOptionsKey() {
  return [
    '#Action=UpdateConfigurationSetTrackingOptions',
    '/#Action=UpdateConfigurationSetTrackingOptions',
    'POST',
  ] as const
}

export function usePostActionUpdateConfigurationSetTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateConfigurationSetTrackingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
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
              (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=UpdateConfigurationSetTrackingOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateConfigurationSetTrackingOptions'].post(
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

export function getGetActionUpdateCustomVerificationEmailTemplateKey(
  options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateCustomVerificationEmailTemplate',
    '/#Action=UpdateCustomVerificationEmailTemplate',
    keyArgs,
  ] as const
}

export function useGetActionUpdateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateCustomVerificationEmailTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=UpdateCustomVerificationEmailTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateCustomVerificationEmailTemplateKey() {
  return [
    '#Action=UpdateCustomVerificationEmailTemplate',
    '/#Action=UpdateCustomVerificationEmailTemplate',
    'POST',
  ] as const
}

export function usePostActionUpdateCustomVerificationEmailTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateCustomVerificationEmailTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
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
              (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=UpdateCustomVerificationEmailTemplate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateCustomVerificationEmailTemplate'].post(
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

export function getGetActionUpdateReceiptRuleKey(
  options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateReceiptRule', '/#Action=UpdateReceiptRule', keyArgs] as const
}

export function useGetActionUpdateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdateReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateReceiptRuleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdateReceiptRule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateReceiptRuleKey() {
  return ['#Action=UpdateReceiptRule', '/#Action=UpdateReceiptRule', 'POST'] as const
}

export function usePostActionUpdateReceiptRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateReceiptRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateReceiptRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[0]
        options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateReceiptRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateReceiptRule'].post(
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

export function getGetActionUpdateTemplateKey(
  options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateTemplate', '/#Action=UpdateTemplate', keyArgs] as const
}

export function useGetActionUpdateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdateTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdateTemplate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdateTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdateTemplate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdateTemplateKey() {
  return ['#Action=UpdateTemplate', '/#Action=UpdateTemplate', 'POST'] as const
}

export function usePostActionUpdateTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdateTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdateTemplate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[0]
        options: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdateTemplate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdateTemplate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionVerifyDomainDkimKey(
  options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyDomainDkim', '/#Action=VerifyDomainDkim', keyArgs] as const
}

export function useGetActionVerifyDomainDkim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyDomainDkimKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyDomainDkim'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionVerifyDomainDkim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyDomainDkimKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyDomainDkim'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionVerifyDomainDkimKey() {
  return ['#Action=VerifyDomainDkim', '/#Action=VerifyDomainDkim', 'POST'] as const
}

export function usePostActionVerifyDomainDkim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionVerifyDomainDkimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainDkim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[0]
        options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[0]
            options: Parameters<(typeof client)['#Action=VerifyDomainDkim']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=VerifyDomainDkim'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionVerifyDomainIdentityKey(
  options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyDomainIdentity', '/#Action=VerifyDomainIdentity', keyArgs] as const
}

export function useGetActionVerifyDomainIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyDomainIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyDomainIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionVerifyDomainIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyDomainIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyDomainIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionVerifyDomainIdentityKey() {
  return ['#Action=VerifyDomainIdentity', '/#Action=VerifyDomainIdentity', 'POST'] as const
}

export function usePostActionVerifyDomainIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionVerifyDomainIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyDomainIdentity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[0]
        options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[0]
            options: Parameters<(typeof client)['#Action=VerifyDomainIdentity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=VerifyDomainIdentity'].post(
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

export function getGetActionVerifyEmailAddressKey(
  options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyEmailAddress', '/#Action=VerifyEmailAddress', keyArgs] as const
}

export function useGetActionVerifyEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyEmailAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyEmailAddress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionVerifyEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyEmailAddressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyEmailAddress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionVerifyEmailAddressKey() {
  return ['#Action=VerifyEmailAddress', '/#Action=VerifyEmailAddress', 'POST'] as const
}

export function usePostActionVerifyEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionVerifyEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailAddress']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[0]
        options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[0]
            options: Parameters<(typeof client)['#Action=VerifyEmailAddress']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=VerifyEmailAddress'].post(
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

export function getGetActionVerifyEmailIdentityKey(
  options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=VerifyEmailIdentity', '/#Action=VerifyEmailIdentity', keyArgs] as const
}

export function useGetActionVerifyEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyEmailIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyEmailIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionVerifyEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionVerifyEmailIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=VerifyEmailIdentity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionVerifyEmailIdentityKey() {
  return ['#Action=VerifyEmailIdentity', '/#Action=VerifyEmailIdentity', 'POST'] as const
}

export function usePostActionVerifyEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionVerifyEmailIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=VerifyEmailIdentity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[0]
        options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[0]
            options: Parameters<(typeof client)['#Action=VerifyEmailIdentity']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=VerifyEmailIdentity'].post(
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
