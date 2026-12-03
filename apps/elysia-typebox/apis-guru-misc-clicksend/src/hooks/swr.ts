import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAccountKey() {
  return ['account', '/account'] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountKey() {
  return ['account', '/account', 'PUT'] as const
}

export function usePutAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.put>[0]
      options?: Parameters<typeof client.account.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.put>[0]
        options?: Parameters<typeof client.account.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.put>[0]
            options?: Parameters<typeof client.account.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountKey() {
  return ['account', '/account', 'POST'] as const
}

export function usePostAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.post>[0]
      options?: Parameters<typeof client.account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.post>[0]
        options?: Parameters<typeof client.account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.post>[0]
            options?: Parameters<typeof client.account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountVerifySendKey() {
  return ['account-verify', '/account-verify/send', 'PUT'] as const
}

export function usePutAccountVerifySend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['account-verify']['send']['put']>[0]
      options?: Parameters<(typeof client)['account-verify']['send']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountVerifySendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['account-verify']['send']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['account-verify']['send']['put']>[0]
        options?: Parameters<(typeof client)['account-verify']['send']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['account-verify']['send']['put']>[0]
            options?: Parameters<(typeof client)['account-verify']['send']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['account-verify'].send.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountVerifyVerifyActivationTokenKey() {
  return ['account-verify', '/account-verify/verify/{activation_token}', 'PUT'] as const
}

export function usePutAccountVerifyVerifyActivationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['account-verify']['verify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountVerifyVerifyActivationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['account-verify']['verify']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['account-verify']['verify']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['account-verify']
          .verify(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountUsageYearMonthTypeKey(
  params: Parameters<typeof client.account.usage>[0],
  params2: Parameters<ReturnType<typeof client.account.usage>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0],
) {
  return ['account', '/account/usage/{year}/{month}/{type}', params, params2, params3] as const
}

export function useGetAccountUsageYearMonthType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.usage>[0],
  params2: Parameters<ReturnType<typeof client.account.usage>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountUsageYearMonthTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .usage(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountUsageYearMonthType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.usage>[0],
  params2: Parameters<ReturnType<typeof client.account.usage>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.usage>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountUsageYearMonthTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.account.usage>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .usage(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationsEmailReceiptKey() {
  return ['automations', '/automations/email/receipt'] as const
}

export function useGetAutomationsEmailReceipt<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.email.receipt.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.email.receipt.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsEmailReceiptKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.email.receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsEmailReceipt<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.email.receipt.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.email.receipt.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsEmailReceiptKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.email.receipt.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.email.receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsEmailReceiptKey() {
  return ['automations', '/automations/email/receipt', 'POST'] as const
}

export function usePostAutomationsEmailReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.email.receipt.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.email.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.email.receipt.post>[0]
      options?: Parameters<typeof client.automations.email.receipt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsEmailReceiptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.email.receipt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.email.receipt.post>[0]
        options?: Parameters<typeof client.automations.email.receipt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.email.receipt.post>[0]
            options?: Parameters<typeof client.automations.email.receipt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.email.receipt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsEmailReceiptRuleIdKey(
  params: Parameters<typeof client.automations.email.receipt>[0],
) {
  return ['automations', '/automations/email/receipt/{rule_id}', params] as const
}

export function useGetAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.email.receipt>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.email.receipt>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsEmailReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.email.receipt(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.email.receipt>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.email.receipt>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsEmailReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.email.receipt(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsEmailReceiptRuleIdKey() {
  return ['automations', '/automations/email/receipt/{rule_id}', 'PUT'] as const
}

export function usePutAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.email.receipt>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsEmailReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.email.receipt>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.email
          .receipt(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsEmailReceiptRuleIdKey() {
  return ['automations', '/automations/email/receipt/{rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsEmailReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.email.receipt>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsEmailReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.email.receipt>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.email.receipt>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.email
          .receipt(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsFaxInboundKey() {
  return ['automations', '/automations/fax/inbound'] as const
}

export function useGetAutomationsFaxInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.fax.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxInboundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsFaxInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.fax.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxInboundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.inbound.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsFaxInboundKey() {
  return ['automations', '/automations/fax/inbound', 'POST'] as const
}

export function usePostAutomationsFaxInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.inbound.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.inbound.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.fax.inbound.post>[0]
      options?: Parameters<typeof client.automations.fax.inbound.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsFaxInboundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.inbound.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.fax.inbound.post>[0]
        options?: Parameters<typeof client.automations.fax.inbound.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.fax.inbound.post>[0]
            options?: Parameters<typeof client.automations.fax.inbound.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax.inbound.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsFaxInboundInboundRuleIdKey(
  params: Parameters<typeof client.automations.fax.inbound>[0],
) {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', params] as const
}

export function useGetAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxInboundInboundRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxInboundInboundRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsFaxInboundInboundRuleIdKey() {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', 'PUT'] as const
}

export function usePutAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.inbound>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsFaxInboundInboundRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax
          .inbound(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsFaxInboundInboundRuleIdKey() {
  return ['automations', '/automations/fax/inbound/{inbound_rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsFaxInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.inbound>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsFaxInboundInboundRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.inbound>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.inbound>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax
          .inbound(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsFaxReceiptsKey() {
  return ['automations', '/automations/fax/receipts'] as const
}

export function useGetAutomationsFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.fax.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.fax.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsFaxReceiptsKey() {
  return ['automations', '/automations/fax/receipts', 'POST'] as const
}

export function usePostAutomationsFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.fax.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.fax.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.fax.receipts.post>[0]
      options?: Parameters<typeof client.automations.fax.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsFaxReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.fax.receipts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.fax.receipts.post>[0]
        options?: Parameters<typeof client.automations.fax.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.fax.receipts.post>[0]
            options?: Parameters<typeof client.automations.fax.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsFaxReceiptsRuleIdKey(
  params: Parameters<typeof client.automations.fax.receipts>[0],
) {
  return ['automations', '/automations/fax/receipts/{rule_id}', params] as const
}

export function useGetAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxReceiptsRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsFaxReceiptsRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.fax.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsFaxReceiptsRuleIdKey() {
  return ['automations', '/automations/fax/receipts/{rule_id}', 'PUT'] as const
}

export function usePutAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsFaxReceiptsRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax
          .receipts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsFaxReceiptsRuleIdKey() {
  return ['automations', '/automations/fax/receipts/{rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsFaxReceiptsRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.fax.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsFaxReceiptsRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.fax.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.fax.receipts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.fax
          .receipts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsSmsInboundKey() {
  return ['automations', '/automations/sms/inbound'] as const
}

export function useGetAutomationsSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.sms.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsInboundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.sms.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsInboundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.inbound.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsSmsInboundIndexKey() {
  return ['automations', '/automations/sms/inbound/', 'POST'] as const
}

export function usePostAutomationsSmsInboundIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.inbound.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.inbound.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.sms.inbound.post>[0]
      options?: Parameters<typeof client.automations.sms.inbound.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsSmsInboundIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.inbound.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.sms.inbound.post>[0]
        options?: Parameters<typeof client.automations.sms.inbound.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.sms.inbound.post>[0]
            options?: Parameters<typeof client.automations.sms.inbound.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms.inbound.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsSmsInboundInboundRuleIdKey(
  params: Parameters<typeof client.automations.sms.inbound>[0],
) {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', params] as const
}

export function useGetAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsInboundInboundRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsInboundInboundRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsSmsInboundInboundRuleIdKey() {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', 'PUT'] as const
}

export function usePutAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.inbound>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsSmsInboundInboundRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms
          .inbound(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsSmsInboundInboundRuleIdKey() {
  return ['automations', '/automations/sms/inbound/{inbound_rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsSmsInboundInboundRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.inbound>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsSmsInboundInboundRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.inbound>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.inbound>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms
          .inbound(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsSmsReceiptsKey() {
  return ['automations', '/automations/sms/receipts'] as const
}

export function useGetAutomationsSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.sms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.sms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsSmsReceiptsKey() {
  return ['automations', '/automations/sms/receipts', 'POST'] as const
}

export function usePostAutomationsSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.sms.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.sms.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.sms.receipts.post>[0]
      options?: Parameters<typeof client.automations.sms.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsSmsReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.sms.receipts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.sms.receipts.post>[0]
        options?: Parameters<typeof client.automations.sms.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.sms.receipts.post>[0]
            options?: Parameters<typeof client.automations.sms.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsSmsReceiptsReceiptRuleIdKey(
  params: Parameters<typeof client.automations.sms.receipts>[0],
) {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', params] as const
}

export function useGetAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsReceiptsReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsSmsReceiptsReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.sms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsSmsReceiptsReceiptRuleIdKey() {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', 'PUT'] as const
}

export function usePutAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsSmsReceiptsReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms
          .receipts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsSmsReceiptsReceiptRuleIdKey() {
  return ['automations', '/automations/sms/receipts/{receipt_rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsSmsReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.sms.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsSmsReceiptsReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.sms.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.sms.receipts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.sms
          .receipts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsVoiceReceiptsKey() {
  return ['automations', '/automations/voice/receipts'] as const
}

export function useGetAutomationsVoiceReceipts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.voice.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsVoiceReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.voice.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsVoiceReceipts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automations.voice.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsVoiceReceiptsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.automations.voice.receipts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.voice.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationsVoiceReceiptsKey() {
  return ['automations', '/automations/voice/receipts', 'POST'] as const
}

export function usePostAutomationsVoiceReceipts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automations.voice.receipts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automations.voice.receipts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automations.voice.receipts.post>[0]
      options?: Parameters<typeof client.automations.voice.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationsVoiceReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automations.voice.receipts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automations.voice.receipts.post>[0]
        options?: Parameters<typeof client.automations.voice.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automations.voice.receipts.post>[0]
            options?: Parameters<typeof client.automations.voice.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.voice.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationsVoiceReceiptsReceiptRuleIdKey(
  params: Parameters<typeof client.automations.voice.receipts>[0],
) {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', params] as const
}

export function useGetAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.voice.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsVoiceReceiptsReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.voice.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.voice.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationsVoiceReceiptsReceiptRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automations.voice.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationsVoiceReceiptsReceiptRuleIdKey() {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', 'PUT'] as const
}

export function usePutAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.voice.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationsVoiceReceiptsReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.voice
          .receipts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAutomationsVoiceReceiptsReceiptRuleIdKey() {
  return ['automations', '/automations/voice/receipts/{receipt_rule_id}', 'DELETE'] as const
}

export function useDeleteAutomationsVoiceReceiptsReceiptRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations.voice.receipts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAutomationsVoiceReceiptsReceiptRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automations.voice.receipts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations.voice.receipts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automations.voice
          .receipts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactSuggestionsKey() {
  return ['contact-suggestions', '/contact-suggestions'] as const
}

export function useGetContactSuggestions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['contact-suggestions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactSuggestionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-suggestions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactSuggestions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['contact-suggestions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactSuggestionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['contact-suggestions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-suggestions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCountriesKey() {
  return ['countries', '/countries'] as const
}

export function useGetCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCountries<
  TError = Exclude<Awaited<ReturnType<typeof client.countries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.countries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCountriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.countries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.countries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeliveryIssuesKey() {
  return ['delivery-issues', '/delivery-issues'] as const
}

export function useGetDeliveryIssues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['delivery-issues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeliveryIssuesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['delivery-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeliveryIssues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['delivery-issues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDeliveryIssuesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['delivery-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['delivery-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeliveryIssuesKey() {
  return ['delivery-issues', '/delivery-issues', 'POST'] as const
}

export function usePostDeliveryIssues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['delivery-issues']['post']>[0]
      options?: Parameters<(typeof client)['delivery-issues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeliveryIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['delivery-issues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['delivery-issues']['post']>[0]
        options?: Parameters<(typeof client)['delivery-issues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['delivery-issues']['post']>[0]
            options?: Parameters<(typeof client)['delivery-issues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['delivery-issues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsKey() {
  return ['email-campaigns', '/email-campaigns'] as const
}

export function useGetEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['email-campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailCampaignsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['email-campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailCampaignsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['email-campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailCampaignsPriceKey() {
  return ['email-campaigns', '/email-campaigns/price', 'POST'] as const
}

export function usePostEmailCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['email-campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client)['email-campaigns']['price']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['email-campaigns']['price']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['email-campaigns']['price']['post']>[0]
        options?: Parameters<(typeof client)['email-campaigns']['price']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['email-campaigns']['price']['post']>[0]
            options?: Parameters<(typeof client)['email-campaigns']['price']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['email-campaigns'].price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailCampaignsSendKey() {
  return ['email-campaigns', '/email-campaigns/send', 'POST'] as const
}

export function usePostEmailCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['email-campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client)['email-campaigns']['send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['email-campaigns']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['email-campaigns']['send']['post']>[0]
        options?: Parameters<(typeof client)['email-campaigns']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['email-campaigns']['send']['post']>[0]
            options?: Parameters<(typeof client)['email-campaigns']['send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['email-campaigns'].send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsCampaignIdHistoryKey(
  params: Parameters<(typeof client)['email-campaigns']>[0],
) {
  return ['email-campaigns', '/email-campaigns/{campaign_id}/history', params] as const
}

export function useGetEmailCampaignsCampaignIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'](params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaignsCampaignIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'](params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailCampaignsEmailCampaignIdKey(
  params: Parameters<(typeof client)['email-campaigns']>[0],
) {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}', params] as const
}

export function useGetEmailCampaignsEmailCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsEmailCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaignsEmailCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsEmailCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['email-campaigns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEmailCampaignsEmailCampaignIdKey() {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}', 'PUT'] as const
}

export function usePutEmailCampaignsEmailCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailCampaignsEmailCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['email-campaigns'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEmailCampaignsEmailCampaignIdCancelKey() {
  return ['email-campaigns', '/email-campaigns/{email_campaign_id}/cancel', 'PUT'] as const
}

export function usePutEmailCampaignsEmailCampaignIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['email-campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailCampaignsEmailCampaignIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['email-campaigns']>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['email-campaigns'](params).cancel.put(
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

export function getPutEmailAddressVerifyEmailAddressIdSendKey() {
  return ['email', '/email/address-verify/{email_address_id}/send', 'PUT'] as const
}

export function usePutEmailAddressVerifyEmailAddressIdSend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['address-verify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailAddressVerifyEmailAddressIdSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['address-verify']>['send']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.email)['address-verify']>['send']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.email)['address-verify']>['send']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.email['address-verify'](params).send.put(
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

export function getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenKey() {
  return [
    'email',
    '/email/address-verify/{email_address_id}/verify/{activation_token}',
    'PUT',
  ] as const
}

export function usePutEmailAddressVerifyEmailAddressIdVerifyActivationToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['address-verify']>[0],
  params2: Parameters<ReturnType<(typeof client.email)['address-verify']>['verify']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailAddressVerifyEmailAddressIdVerifyActivationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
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
            body?: Parameters<
              ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.email)['address-verify']>['verify']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.email['address-verify'](params)
          .verify(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailAddressesKey() {
  return ['email', '/email/addresses'] as const
}

export function useGetEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailAddressesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailAddressesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.email.addresses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailAddressesKey() {
  return ['email', '/email/addresses', 'POST'] as const
}

export function usePostEmailAddresses<
  TError = Exclude<Awaited<ReturnType<typeof client.email.addresses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.addresses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.addresses.post>[0]
      options?: Parameters<typeof client.email.addresses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.addresses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.addresses.post>[0]
        options?: Parameters<typeof client.email.addresses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.addresses.post>[0]
            options?: Parameters<typeof client.email.addresses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.addresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailAddressesEmailAddressIdKey(
  params: Parameters<typeof client.email.addresses>[0],
) {
  return ['email', '/email/addresses/{email_address_id}', params] as const
}

export function useGetEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailAddressesEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailAddressesEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.addresses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEmailAddressesEmailAddressIdKey() {
  return ['email', '/email/addresses/{email_address_id}', 'DELETE'] as const
}

export function useDeleteEmailAddressesEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEmailAddressesEmailAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.email.addresses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.addresses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailHistoryKey() {
  return ['email', '/email/history'] as const
}

export function useGetEmailHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.email.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailHistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.email.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailHistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.email.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailMasterTemplatesKey() {
  return ['email', '/email/master-templates'] as const
}

export function useGetEmailMasterTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.email)['master-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailMasterTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.email)['master-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.email)['master-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailMasterTemplatesCategoriesKey() {
  return ['email', '/email/master-templates-categories'] as const
}

export function useGetEmailMasterTemplatesCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.email)['master-templates-categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates-categories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailMasterTemplatesCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.email)['master-templates-categories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.email)['master-templates-categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates-categories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailMasterTemplatesCategoriesCategoryIdKey(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
) {
  return ['email', '/email/master-templates-categories/{category_id}', params] as const
}

export function useGetEmailMasterTemplatesCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.email)['master-templates-categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.email['master-templates-categories'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailMasterTemplatesCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.email)['master-templates-categories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.email)['master-templates-categories']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.email['master-templates-categories'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesKey(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
) {
  return [
    'email',
    '/email/master-templates-categories/{category_id}/master-templates',
    params,
  ] as const
}

export function useGetEmailMasterTemplatesCategoriesCategoryIdMasterTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.email['master-templates-categories'](params)['master-templates'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailMasterTemplatesCategoriesCategoryIdMasterTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates-categories']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.email)['master-templates-categories']>['master-templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.email['master-templates-categories'](params)['master-templates'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmailMasterTemplatesTemplateIdKey(
  params: Parameters<(typeof client.email)['master-templates']>[0],
) {
  return ['email', '/email/master-templates/{template_id}', params] as const
}

export function useGetEmailMasterTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.email)['master-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailMasterTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['master-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.email)['master-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailMasterTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['master-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email['master-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailPriceKey() {
  return ['email', '/email/price', 'POST'] as const
}

export function usePostEmailPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.email.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.price.post>[0]
      options?: Parameters<typeof client.email.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.price.post>[0]
        options?: Parameters<typeof client.email.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.price.post>[0]
            options?: Parameters<typeof client.email.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailReceiptsKey() {
  return ['email', '/email/receipts', 'POST'] as const
}

export function usePostEmailReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.email.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.receipts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.receipts.post>[0]
      options?: Parameters<typeof client.email.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.receipts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.receipts.post>[0]
        options?: Parameters<typeof client.email.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.receipts.post>[0]
            options?: Parameters<typeof client.email.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailSendKey() {
  return ['email', '/email/send', 'POST'] as const
}

export function usePostEmailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.email.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.send.post>[0]
      options?: Parameters<typeof client.email.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.send.post>[0]
        options?: Parameters<typeof client.email.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.send.post>[0]
            options?: Parameters<typeof client.email.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailTemplatesKey() {
  return ['email', '/email/templates'] as const
}

export function useGetEmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEmailTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.email.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailTemplatesKey() {
  return ['email', '/email/templates', 'POST'] as const
}

export function usePostEmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.email.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.templates.post>[0]
      options?: Parameters<typeof client.email.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.templates.post>[0]
        options?: Parameters<typeof client.email.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.templates.post>[0]
            options?: Parameters<typeof client.email.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailTemplatesImagesTemplateIdKey() {
  return ['email', '/email/templates-images/{template_id}', 'POST'] as const
}

export function usePostEmailTemplatesImagesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.email)['templates-images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailTemplatesImagesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.email)['templates-images']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.email)['templates-images']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email['templates-images'](params).post(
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

export function getGetEmailTemplatesTemplateIdKey(
  params: Parameters<typeof client.email.templates>[0],
) {
  return ['email', '/email/templates/{template_id}', params] as const
}

export function useGetEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.email.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEmailTemplatesTemplateIdKey() {
  return ['email', '/email/templates/{template_id}', 'PUT'] as const
}

export function usePutEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.email.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.email.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.email.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.email.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.email.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.email.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEmailTemplatesTemplateIdKey() {
  return ['email', '/email/templates/{template_id}', 'DELETE'] as const
}

export function useDeleteEmailTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.email.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEmailTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.email.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.email.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.email.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.email.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.email.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFaxPriceKey() {
  return ['fax', '/fax/price', 'POST'] as const
}

export function usePostFaxPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax.price.post>[0]
      options?: Parameters<typeof client.fax.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax.price.post>[0]
        options?: Parameters<typeof client.fax.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax.price.post>[0]
            options?: Parameters<typeof client.fax.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxReceiptsKey() {
  return ['fax', '/fax/receipts'] as const
}

export function useGetFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.fax.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFaxReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.fax.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxReceiptsKey() {
  return ['fax', '/fax/receipts', 'POST'] as const
}

export function usePostFaxReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.receipts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax.receipts.post>[0]
      options?: Parameters<typeof client.fax.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax.receipts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax.receipts.post>[0]
        options?: Parameters<typeof client.fax.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax.receipts.post>[0]
            options?: Parameters<typeof client.fax.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFaxReceiptsReadKey() {
  return ['fax', '/fax/receipts-read', 'PUT'] as const
}

export function usePutFaxReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.fax)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.fax)['receipts-read']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFaxReceiptsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.fax)['receipts-read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.fax)['receipts-read']['put']>[0]
        options?: Parameters<(typeof client.fax)['receipts-read']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.fax)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.fax)['receipts-read']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax['receipts-read'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFaxReceiptsMessageIdKey(params: Parameters<typeof client.fax.receipts>[0]) {
  return ['fax', '/fax/receipts/{message_id}', params] as const
}

export function useGetFaxReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFaxReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.fax.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.fax.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFaxReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.fax.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.fax.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFaxSendKey() {
  return ['fax', '/fax/send', 'POST'] as const
}

export function usePostFaxSend<
  TError = Exclude<Awaited<ReturnType<typeof client.fax.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.fax.send.post>[0]
      options?: Parameters<typeof client.fax.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFaxSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.fax.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.fax.send.post>[0]
        options?: Parameters<typeof client.fax.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.fax.send.post>[0]
            options?: Parameters<typeof client.fax.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.fax.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutForgotPasswordKey() {
  return ['forgot-password', '/forgot-password', 'PUT'] as const
}

export function usePutForgotPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-password']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-password']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['forgot-password']['put']>[0]
      options?: Parameters<(typeof client)['forgot-password']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutForgotPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['forgot-password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['forgot-password']['put']>[0]
        options?: Parameters<(typeof client)['forgot-password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['forgot-password']['put']>[0]
            options?: Parameters<(typeof client)['forgot-password']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['forgot-password'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutForgotPasswordVerifyKey() {
  return ['forgot-password', '/forgot-password/verify', 'PUT'] as const
}

export function usePutForgotPasswordVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['forgot-password']['verify']['put']>[0]
      options?: Parameters<(typeof client)['forgot-password']['verify']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutForgotPasswordVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['forgot-password']['verify']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['forgot-password']['verify']['put']>[0]
        options?: Parameters<(typeof client)['forgot-password']['verify']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['forgot-password']['verify']['put']>[0]
            options?: Parameters<(typeof client)['forgot-password']['verify']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['forgot-password'].verify.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutForgotUsernameKey() {
  return ['forgot-username', '/forgot-username', 'PUT'] as const
}

export function usePutForgotUsername<
  TError = Exclude<Awaited<ReturnType<(typeof client)['forgot-username']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['forgot-username']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['forgot-username']['put']>[0]
      options?: Parameters<(typeof client)['forgot-username']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutForgotUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['forgot-username']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['forgot-username']['put']>[0]
        options?: Parameters<(typeof client)['forgot-username']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['forgot-username']['put']>[0]
            options?: Parameters<(typeof client)['forgot-username']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['forgot-username'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsKey() {
  return ['lists', '/lists'] as const
}

export function useGetLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetListsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListsKey() {
  return ['lists', '/lists', 'POST'] as const
}

export function usePostLists<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lists.post>[0]
      options?: Parameters<typeof client.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lists.post>[0]
        options?: Parameters<typeof client.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lists.post>[0]
            options?: Parameters<typeof client.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutListsFromListIdContactsContactIdToListIdKey() {
  return ['lists', '/lists/{from_list_id}/contacts/{contact_id}/{to_list_id}', 'PUT'] as const
}

export function usePutListsFromListIdContactsContactIdToListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsFromListIdContactsContactIdToListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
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
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          .contacts(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsListIdKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{list_id}', params] as const
}

export function useGetListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsListIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsListIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutListsListIdKey() {
  return ['lists', '/lists/{list_id}', 'PUT'] as const
}

export function usePutListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteListsListIdKey() {
  return ['lists', '/lists/{list_id}', 'DELETE'] as const
}

export function useDeleteListsListId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsListIdContactsKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{list_id}/contacts', params] as const
}

export function useGetListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdContactsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostListsListIdContactsKey() {
  return ['lists', '/lists/{list_id}/contacts', 'POST'] as const
}

export function usePostListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsListIdContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['contacts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsListIdContactsContactIdKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
) {
  return ['lists', '/lists/{list_id}/contacts/{contact_id}', params, params2] as const
}

export function useGetListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdContactsContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).contacts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdContactsContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).contacts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutListsListIdContactsContactIdKey() {
  return ['lists', '/lists/{list_id}/contacts/{contact_id}', 'PUT'] as const
}

export function usePutListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsListIdContactsContactIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          .contacts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteListsListIdContactsContactIdKey() {
  return ['lists', '/lists/{list_id}/contacts/{contact_id}', 'DELETE'] as const
}

export function useDeleteListsListIdContactsContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteListsListIdContactsContactIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['contacts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          .contacts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListsListIdImportKey() {
  return ['lists', '/lists/{list_id}/import', 'POST'] as const
}

export function usePostListsListIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsListIdImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lists>['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lists(params).import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListsListIdImportCsvPreviewKey() {
  return ['lists', '/lists/{list_id}/import-csv-preview', 'POST'] as const
}

export function usePostListsListIdImportCsvPreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListsListIdImportCsvPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-csv-preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['import-csv-preview']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          ['import-csv-preview'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetListsListIdImportFieldsKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{list_id}/import-fields', params] as const
}

export function useGetListsListIdImportFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['import-fields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdImportFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params)['import-fields'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsListIdImportFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['import-fields']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsListIdImportFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['import-fields']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params)['import-fields'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutListsListIdRemoveDuplicatesKey() {
  return ['lists', '/lists/{list_id}/remove-duplicates', 'PUT'] as const
}

export function usePutListsListIdRemoveDuplicates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsListIdRemoveDuplicatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['remove-duplicates']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[0]
        options?: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[0]
            options?: Parameters<ReturnType<typeof client.lists>['remove-duplicates']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          ['remove-duplicates'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutListsListIdRemoveOptedOutContactsOptOutListIdKey() {
  return ['lists', '/lists/{list_id}/remove-opted-out-contacts/{opt_out_list_id}', 'PUT'] as const
}

export function usePutListsListIdRemoveOptedOutContactsOptOutListId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['remove-opted-out-contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutListsListIdRemoveOptedOutContactsOptOutListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.lists>['remove-opted-out-contacts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .lists(params)
          ['remove-opted-out-contacts'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMmsCancelAllKey() {
  return ['mms', '/mms/cancel-all', 'PUT'] as const
}

export function usePutMmsCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.mms)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.mms)['cancel-all']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMmsCancelAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.mms)['cancel-all']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.mms)['cancel-all']['put']>[0]
        options?: Parameters<(typeof client.mms)['cancel-all']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.mms)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.mms)['cancel-all']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mms['cancel-all'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMmsPriceKey() {
  return ['mms', '/mms/price', 'POST'] as const
}

export function usePostMmsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mms.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mms.price.post>[0]
      options?: Parameters<typeof client.mms.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mms.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mms.price.post>[0]
        options?: Parameters<typeof client.mms.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mms.price.post>[0]
            options?: Parameters<typeof client.mms.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mms.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMmsReceiptsKey() {
  return ['mms', '/mms/receipts'] as const
}

export function useGetMmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMmsReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMmsReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mms.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMmsReceiptsReadKey() {
  return ['mms', '/mms/receipts-read', 'PUT'] as const
}

export function usePutMmsReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.mms)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.mms)['receipts-read']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMmsReceiptsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.mms)['receipts-read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.mms)['receipts-read']['put']>[0]
        options?: Parameters<(typeof client.mms)['receipts-read']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.mms)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.mms)['receipts-read']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mms['receipts-read'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMmsReceiptsMessageIdKey(params: Parameters<typeof client.mms.receipts>[0]) {
  return ['mms', '/mms/receipts/{message_id}', params] as const
}

export function useGetMmsReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMmsReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMmsReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMmsReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMmsSendKey() {
  return ['mms', '/mms/send', 'POST'] as const
}

export function usePostMmsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.mms.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mms.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mms.send.post>[0]
      options?: Parameters<typeof client.mms.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMmsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mms.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mms.send.post>[0]
        options?: Parameters<typeof client.mms.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mms.send.post>[0]
            options?: Parameters<typeof client.mms.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mms.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMmsMessageIdCancelKey() {
  return ['mms', '/mms/{message_id}/cancel', 'PUT'] as const
}

export function usePutMmsMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMmsMessageIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mms>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.mms>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mms(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNumbersKey() {
  return ['numbers', '/numbers'] as const
}

export function useGetNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNumbersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNumbersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNumbersBuyDedicatedNumberKey() {
  return ['numbers', '/numbers/buy/{dedicated_number}', 'POST'] as const
}

export function usePostNumbersBuyDedicatedNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.numbers.buy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNumbersBuyDedicatedNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.numbers.buy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[0]
        options?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.numbers.buy>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.numbers.buy(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostDirectMailCampaignsKey() {
  return ['post', '/post/direct-mail/campaigns'] as const
}

export function useGetPostDirectMailCampaigns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostDirectMailCampaignsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['direct-mail'].campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostDirectMailCampaigns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostDirectMailCampaignsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['direct-mail'].campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPostDirectMailCampaignsPriceKey() {
  return ['post', '/post/direct-mail/campaigns/price', 'POST'] as const
}

export function usePostPostDirectMailCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostDirectMailCampaignsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['price']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[0]
        options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.post)['direct-mail']['campaigns']['price']['post']>[0]
            options?: Parameters<
              (typeof client.post)['direct-mail']['campaigns']['price']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.post['direct-mail'].campaigns.price.post(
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

export function getPostPostDirectMailCampaignsSendKey() {
  return ['post', '/post/direct-mail/campaigns/send', 'POST'] as const
}

export function usePostPostDirectMailCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostDirectMailCampaignsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.post)['direct-mail']['campaigns']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[0]
        options?: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.post)['direct-mail']['campaigns']['send']['post']>[0]
            options?: Parameters<
              (typeof client.post)['direct-mail']['campaigns']['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.post['direct-mail'].campaigns.send.post(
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

export function getPostPostLettersDetectAddressKey() {
  return ['post', '/post/letters/detect-address', 'POST'] as const
}

export function usePostPostLettersDetectAddress<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.post.letters)['detect-address']['post']>[0]
      options?: Parameters<(typeof client.post.letters)['detect-address']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostLettersDetectAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.post.letters)['detect-address']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.post.letters)['detect-address']['post']>[0]
        options?: Parameters<(typeof client.post.letters)['detect-address']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.post.letters)['detect-address']['post']>[0]
            options?: Parameters<(typeof client.post.letters)['detect-address']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.post.letters['detect-address'].post(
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

export function getGetPostLettersHistoryKey() {
  return ['post', '/post/letters/history'] as const
}

export function useGetPostLettersHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.letters.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.post.letters.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPostLettersHistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.post.letters.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post.letters.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostLettersHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.letters.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.post.letters.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPostLettersHistoryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.post.letters.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post.letters.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPostLettersPriceKey() {
  return ['post', '/post/letters/price', 'POST'] as const
}

export function usePostPostLettersPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.letters.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.post.letters.price.post>[0]
      options?: Parameters<typeof client.post.letters.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostLettersPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post.letters.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.post.letters.price.post>[0]
        options?: Parameters<typeof client.post.letters.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post.letters.price.post>[0]
            options?: Parameters<typeof client.post.letters.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post.letters.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPostLettersSendKey() {
  return ['post', '/post/letters/send', 'POST'] as const
}

export function usePostPostLettersSend<
  TError = Exclude<Awaited<ReturnType<typeof client.post.letters.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.letters.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.post.letters.send.post>[0]
      options?: Parameters<typeof client.post.letters.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostLettersSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post.letters.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.post.letters.send.post>[0]
        options?: Parameters<typeof client.post.letters.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post.letters.send.post>[0]
            options?: Parameters<typeof client.post.letters.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post.letters.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostPostcardsHistoryKey() {
  return ['post', '/post/postcards/history'] as const
}

export function useGetPostPostcardsHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.postcards.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.post.postcards.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostPostcardsHistoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.post.postcards.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post.postcards.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostPostcardsHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.history.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.postcards.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.post.postcards.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostPostcardsHistoryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.post.postcards.history.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post.postcards.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPostPostcardsPriceKey() {
  return ['post', '/post/postcards/price', 'POST'] as const
}

export function usePostPostPostcardsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.postcards.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.post.postcards.price.post>[0]
      options?: Parameters<typeof client.post.postcards.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostPostcardsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.post.postcards.price.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.post.postcards.price.post>[0]
        options?: Parameters<typeof client.post.postcards.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post.postcards.price.post>[0]
            options?: Parameters<typeof client.post.postcards.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post.postcards.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPostPostcardsSendKey() {
  return ['post', '/post/postcards/send', 'POST'] as const
}

export function usePostPostPostcardsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.post.postcards.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post.postcards.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.post.postcards.send.post>[0]
      options?: Parameters<typeof client.post.postcards.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostPostcardsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post.postcards.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.post.postcards.send.post>[0]
        options?: Parameters<typeof client.post.postcards.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post.postcards.send.post>[0]
            options?: Parameters<typeof client.post.postcards.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post.postcards.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostReturnAddressesKey() {
  return ['post', '/post/return-addresses'] as const
}

export function useGetPostReturnAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.post)['return-addresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostReturnAddressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['return-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostReturnAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.post)['return-addresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostReturnAddressesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.post)['return-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['return-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPostReturnAddressesKey() {
  return ['post', '/post/return-addresses', 'POST'] as const
}

export function usePostPostReturnAddresses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.post)['return-addresses']['post']>[0]
      options?: Parameters<(typeof client.post)['return-addresses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostReturnAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.post)['return-addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.post)['return-addresses']['post']>[0]
        options?: Parameters<(typeof client.post)['return-addresses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.post)['return-addresses']['post']>[0]
            options?: Parameters<(typeof client.post)['return-addresses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.post['return-addresses'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostReturnAddressesReturnAddressIdKey(
  params: Parameters<(typeof client.post)['return-addresses']>[0],
) {
  return ['post', '/post/return-addresses/{return_address_id}', params] as const
}

export function useGetPostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.post)['return-addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostReturnAddressesReturnAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['return-addresses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.post)['return-addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostReturnAddressesReturnAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.post['return-addresses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPostReturnAddressesReturnAddressIdKey() {
  return ['post', '/post/return-addresses/{return_address_id}', 'PUT'] as const
}

export function usePutPostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.post)['return-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPostReturnAddressesReturnAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.post['return-addresses'](params).put(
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

export function getDeletePostReturnAddressesReturnAddressIdKey() {
  return ['post', '/post/return-addresses/{return_address_id}', 'DELETE'] as const
}

export function useDeletePostReturnAddressesReturnAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.post)['return-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePostReturnAddressesReturnAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.post)['return-addresses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.post)['return-addresses']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.post['return-addresses'](params).delete(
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

export function getGetRechargeCreditCardKey() {
  return ['recharge', '/recharge/credit-card'] as const
}

export function useGetRechargeCreditCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.recharge)['credit-card']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRechargeCreditCardKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge['credit-card'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRechargeCreditCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.recharge)['credit-card']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRechargeCreditCardKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.recharge)['credit-card']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge['credit-card'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRechargeCreditCardKey() {
  return ['recharge', '/recharge/credit-card', 'PUT'] as const
}

export function usePutRechargeCreditCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.recharge)['credit-card']['put']>[0]
      options?: Parameters<(typeof client.recharge)['credit-card']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRechargeCreditCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.recharge)['credit-card']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.recharge)['credit-card']['put']>[0]
        options?: Parameters<(typeof client.recharge)['credit-card']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.recharge)['credit-card']['put']>[0]
            options?: Parameters<(typeof client.recharge)['credit-card']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recharge['credit-card'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRechargePurchasePackageIdKey() {
  return ['recharge', '/recharge/purchase/{package_id}', 'PUT'] as const
}

export function usePutRechargePurchasePackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recharge.purchase>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRechargePurchasePackageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.purchase>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[0]
        options?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[0]
            options?: Parameters<ReturnType<typeof client.recharge.purchase>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recharge.purchase(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRechargeTransactionsKey() {
  return ['recharge', '/recharge/transactions'] as const
}

export function useGetRechargeTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.recharge.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recharge.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recharge.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRechargeTransactionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recharge.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRechargeTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.recharge.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recharge.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recharge.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRechargeTransactionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recharge.transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRechargeTransactionsTransactionIdKey(
  params: Parameters<typeof client.recharge.transactions>[0],
) {
  return ['recharge', '/recharge/transactions/{transaction_id}', params] as const
}

export function useGetRechargeTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recharge.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recharge.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRechargeTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRechargeTransactionsTransactionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recharge.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.recharge.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRechargeTransactionsTransactionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recharge.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recharge.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReferralAccountsKey() {
  return ['referral', '/referral/accounts'] as const
}

export function useGetReferralAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.referral.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.referral.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.referral.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReferralAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.referral.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.referral.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReferralAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.referral.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.referral.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.referral.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReferralAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.referral.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.referral.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetResellerKey() {
  return ['reseller', '/reseller'] as const
}

export function useGetReseller<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reseller.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResellerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReseller<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reseller.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResellerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reseller.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutResellerKey() {
  return ['reseller', '/reseller', 'PUT'] as const
}

export function usePutReseller<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reseller.put>[0]
      options?: Parameters<typeof client.reseller.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reseller.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reseller.put>[0]
        options?: Parameters<typeof client.reseller.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reseller.put>[0]
            options?: Parameters<typeof client.reseller.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.reseller.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResellerAccountsKey() {
  return ['reseller', '/reseller/accounts'] as const
}

export function useGetResellerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reseller.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResellerAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reseller.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResellerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reseller.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetResellerAccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reseller.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostResellerAccountsKey() {
  return ['reseller', '/reseller/accounts', 'POST'] as const
}

export function usePostResellerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.reseller.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reseller.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reseller.accounts.post>[0]
      options?: Parameters<typeof client.reseller.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResellerAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reseller.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reseller.accounts.post>[0]
        options?: Parameters<typeof client.reseller.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reseller.accounts.post>[0]
            options?: Parameters<typeof client.reseller.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reseller.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResellerAccountsPublicKey() {
  return ['reseller', '/reseller/accounts-public', 'POST'] as const
}

export function usePostResellerAccountsPublic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.reseller)['accounts-public']['post']>[0]
      options?: Parameters<(typeof client.reseller)['accounts-public']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResellerAccountsPublicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.reseller)['accounts-public']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.reseller)['accounts-public']['post']>[0]
        options?: Parameters<(typeof client.reseller)['accounts-public']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.reseller)['accounts-public']['post']>[0]
            options?: Parameters<(typeof client.reseller)['accounts-public']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reseller['accounts-public'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResellerAccountsClientUserIdKey(
  params: Parameters<typeof client.reseller.accounts>[0],
) {
  return ['reseller', '/reseller/accounts/{client_user_id}', params] as const
}

export function useGetResellerAccountsClientUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reseller.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reseller.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResellerAccountsClientUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResellerAccountsClientUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reseller.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reseller.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResellerAccountsClientUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutResellerAccountsClientUserIdKey() {
  return ['reseller', '/reseller/accounts/{client_user_id}', 'PUT'] as const
}

export function usePutResellerAccountsClientUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reseller.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResellerAccountsClientUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.reseller.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reseller.accounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutResellerTransferCreditKey() {
  return ['reseller', '/reseller/transfer-credit', 'PUT'] as const
}

export function usePutResellerTransferCredit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.reseller)['transfer-credit']['put']>[0]
      options?: Parameters<(typeof client.reseller)['transfer-credit']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResellerTransferCreditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.reseller)['transfer-credit']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.reseller)['transfer-credit']['put']>[0]
        options?: Parameters<(typeof client.reseller)['transfer-credit']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.reseller)['transfer-credit']['put']>[0]
            options?: Parameters<(typeof client.reseller)['transfer-credit']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reseller['transfer-credit'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResellerSubdomainKey(params: Parameters<typeof client.reseller>[0]) {
  return ['reseller', '/reseller/{subdomain}', params] as const
}

export function useGetResellerSubdomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reseller>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reseller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResellerSubdomainKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResellerSubdomain<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reseller>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reseller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResellerSubdomainKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reseller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reseller(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSdkDownloadTypeKey(params: Parameters<(typeof client)['sdk-download']>[0]) {
  return ['sdk-download', '/sdk-download/{type}', params] as const
}

export function useGetSdkDownloadType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sdk-download']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sdk-download']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdkDownloadTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sdk-download'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSdkDownloadType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sdk-download']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sdk-download']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSdkDownloadTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sdk-download']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sdk-download'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmsCampaignsKey() {
  return ['sms-campaigns', '/sms-campaigns'] as const
}

export function useGetSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sms-campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsCampaignsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sms-campaigns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['sms-campaigns']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsCampaignsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['sms-campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sms-campaigns'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsCampaignsPriceKey() {
  return ['sms-campaigns', '/sms-campaigns/price', 'POST'] as const
}

export function usePostSmsCampaignsPrice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sms-campaigns']['price']['post']>[0]
      options?: Parameters<(typeof client)['sms-campaigns']['price']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['sms-campaigns']['price']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sms-campaigns']['price']['post']>[0]
        options?: Parameters<(typeof client)['sms-campaigns']['price']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['sms-campaigns']['price']['post']>[0]
            options?: Parameters<(typeof client)['sms-campaigns']['price']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sms-campaigns'].price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsCampaignsSendKey() {
  return ['sms-campaigns', '/sms-campaigns/send', 'POST'] as const
}

export function usePostSmsCampaignsSend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['sms-campaigns']['send']['post']>[0]
      options?: Parameters<(typeof client)['sms-campaigns']['send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['sms-campaigns']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['sms-campaigns']['send']['post']>[0]
        options?: Parameters<(typeof client)['sms-campaigns']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['sms-campaigns']['send']['post']>[0]
            options?: Parameters<(typeof client)['sms-campaigns']['send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sms-campaigns'].send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsCampaignsCampaignIdLinkStatisticsKey(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
) {
  return ['sms-campaigns', '/sms-campaigns/{campaign_id}/link-statistics', params] as const
}

export function useGetSmsCampaignsCampaignIdLinkStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdLinkStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sms-campaigns'](params)['link-statistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaignsCampaignIdLinkStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdLinkStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sms-campaigns'](params)['link-statistics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmsCampaignsCampaignIdLinkTrackingKey(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
) {
  return ['sms-campaigns', '/sms-campaigns/{campaign_id}/link-tracking', params] as const
}

export function useGetSmsCampaignsCampaignIdLinkTracking<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdLinkTrackingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sms-campaigns'](params)['link-tracking'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaignsCampaignIdLinkTracking<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdLinkTrackingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['link-tracking']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['sms-campaigns'](params)['link-tracking'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmsCampaignsSmsCampaignIdKey(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
) {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}', params] as const
}

export function useGetSmsCampaignsSmsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsSmsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sms-campaigns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaignsSmsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsSmsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['sms-campaigns'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmsCampaignsSmsCampaignIdKey() {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}', 'PUT'] as const
}

export function usePutSmsCampaignsSmsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsCampaignsSmsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sms-campaigns'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsCampaignsSmsCampaignIdCancelKey() {
  return ['sms-campaigns', '/sms-campaigns/{sms_campaign_id}/cancel', 'PUT'] as const
}

export function usePutSmsCampaignsSmsCampaignIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['sms-campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsCampaignsSmsCampaignIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['sms-campaigns']>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['sms-campaigns'](params).cancel.put(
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

export function getPutSmsCancelAllKey() {
  return ['sms', '/sms/cancel-all', 'PUT'] as const
}

export function usePutSmsCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.sms)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.sms)['cancel-all']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsCancelAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['cancel-all']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.sms)['cancel-all']['put']>[0]
        options?: Parameters<(typeof client.sms)['cancel-all']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.sms)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.sms)['cancel-all']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['cancel-all'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsEmailSmsKey() {
  return ['sms', '/sms/email-sms'] as const
}

export function useGetSmsEmailSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sms)['email-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsEmailSmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsEmailSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sms)['email-sms']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsEmailSmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsEmailSmsKey() {
  return ['sms', '/sms/email-sms', 'POST'] as const
}

export function usePostSmsEmailSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.sms)['email-sms']['post']>[0]
      options?: Parameters<(typeof client.sms)['email-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsEmailSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.sms)['email-sms']['post']>[0]
        options?: Parameters<(typeof client.sms)['email-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.sms)['email-sms']['post']>[0]
            options?: Parameters<(typeof client.sms)['email-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsEmailSmsStrippedStringsKey() {
  return ['sms', '/sms/email-sms-stripped-strings'] as const
}

export function useGetSmsEmailSmsStrippedStrings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsStrippedStringsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms-stripped-strings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsEmailSmsStrippedStrings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsStrippedStringsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms-stripped-strings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsEmailSmsStrippedStringsKey() {
  return ['sms', '/sms/email-sms-stripped-strings', 'POST'] as const
}

export function usePostSmsEmailSmsStrippedStrings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[0]
      options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsEmailSmsStrippedStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['email-sms-stripped-strings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[0]
        options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[0]
            options?: Parameters<(typeof client.sms)['email-sms-stripped-strings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms-stripped-strings'].post(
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

export function getGetSmsEmailSmsStrippedStringsRuleIdKey(
  params: Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0],
) {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', params] as const
}

export function useGetSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsStrippedStringsRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sms['email-sms-stripped-strings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsStrippedStringsRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.sms['email-sms-stripped-strings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmsEmailSmsStrippedStringsRuleIdKey() {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', 'PUT'] as const
}

export function usePutSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsEmailSmsStrippedStringsRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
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
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms-stripped-strings'](params).put(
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

export function getDeleteSmsEmailSmsStrippedStringsRuleIdKey() {
  return ['sms', '/sms/email-sms-stripped-strings/{rule_id}', 'DELETE'] as const
}

export function useDeleteSmsEmailSmsStrippedStringsRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms-stripped-strings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmsEmailSmsStrippedStringsRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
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
            body?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.sms)['email-sms-stripped-strings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms-stripped-strings'](params).delete(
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

export function getGetSmsEmailSmsEmailAddressIdKey(
  params: Parameters<(typeof client.sms)['email-sms']>[0],
) {
  return ['sms', '/sms/email-sms/{email_address_id}', params] as const
}

export function useGetSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsEmailSmsEmailAddressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms['email-sms'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmsEmailSmsEmailAddressIdKey() {
  return ['sms', '/sms/email-sms/{email_address_id}', 'PUT'] as const
}

export function usePutSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsEmailSmsEmailAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmsEmailSmsEmailAddressIdKey() {
  return ['sms', '/sms/email-sms/{email_address_id}', 'DELETE'] as const
}

export function useDeleteSmsEmailSmsEmailAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['email-sms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmsEmailSmsEmailAddressIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['email-sms']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['email-sms']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['email-sms'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsInboundKey() {
  return ['sms', '/sms/inbound'] as const
}

export function useGetSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsInboundKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.inbound.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsInboundKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sms.inbound.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.inbound.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsInboundKey() {
  return ['sms', '/sms/inbound', 'POST'] as const
}

export function usePostSmsInbound<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.inbound.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.inbound.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sms.inbound.post>[0]
      options?: Parameters<typeof client.sms.inbound.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsInboundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.inbound.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.inbound.post>[0]
        options?: Parameters<typeof client.sms.inbound.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.inbound.post>[0]
            options?: Parameters<typeof client.sms.inbound.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.inbound.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsInboundReadKey() {
  return ['sms', '/sms/inbound-read', 'PUT'] as const
}

export function usePutSmsInboundRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.sms)['inbound-read']['put']>[0]
      options?: Parameters<(typeof client.sms)['inbound-read']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsInboundReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['inbound-read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.sms)['inbound-read']['put']>[0]
        options?: Parameters<(typeof client.sms)['inbound-read']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.sms)['inbound-read']['put']>[0]
            options?: Parameters<(typeof client.sms)['inbound-read']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['inbound-read'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsInboundReadMessageIdKey() {
  return ['sms', '/sms/inbound-read/{message_id}', 'PUT'] as const
}

export function usePutSmsInboundReadMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.sms)['inbound-read']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsInboundReadMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.sms)['inbound-read']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.sms)['inbound-read']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['inbound-read'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsInboundOutboundMessageIdKey(
  params: Parameters<typeof client.sms.inbound>[0],
) {
  return ['sms', '/sms/inbound/{outbound_message_id}', params] as const
}

export function useGetSmsInboundOutboundMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sms.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsInboundOutboundMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsInboundOutboundMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.inbound>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sms.inbound>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsInboundOutboundMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.inbound>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.inbound(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsPriceKey() {
  return ['sms', '/sms/price', 'POST'] as const
}

export function usePostSmsPrice<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sms.price.post>[0]
      options?: Parameters<typeof client.sms.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.price.post>[0]
        options?: Parameters<typeof client.sms.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.price.post>[0]
            options?: Parameters<typeof client.sms.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsReceiptsKey() {
  return ['sms', '/sms/receipts'] as const
}

export function useGetSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sms.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsReceiptsKey() {
  return ['sms', '/sms/receipts', 'POST'] as const
}

export function usePostSmsReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.receipts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sms.receipts.post>[0]
      options?: Parameters<typeof client.sms.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.receipts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.receipts.post>[0]
        options?: Parameters<typeof client.sms.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.receipts.post>[0]
            options?: Parameters<typeof client.sms.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsReceiptsReadKey() {
  return ['sms', '/sms/receipts-read', 'PUT'] as const
}

export function usePutSmsReceiptsRead<
  TError = Exclude<Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.sms)['receipts-read']['put']>[0]
      options?: Parameters<(typeof client.sms)['receipts-read']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsReceiptsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sms)['receipts-read']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.sms)['receipts-read']['put']>[0]
        options?: Parameters<(typeof client.sms)['receipts-read']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.sms)['receipts-read']['put']>[0]
            options?: Parameters<(typeof client.sms)['receipts-read']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms['receipts-read'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsReceiptsMessageIdKey(params: Parameters<typeof client.sms.receipts>[0]) {
  return ['sms', '/sms/receipts/{message_id}', params] as const
}

export function useGetSmsReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sms.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsSendKey() {
  return ['sms', '/sms/send', 'POST'] as const
}

export function usePostSmsSend<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sms.send.post>[0]
      options?: Parameters<typeof client.sms.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.send.post>[0]
        options?: Parameters<typeof client.sms.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.send.post>[0]
            options?: Parameters<typeof client.sms.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsTemplatesKey() {
  return ['sms', '/sms/templates'] as const
}

export function useGetSmsTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sms.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmsTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sms.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sms.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsTemplatesKey() {
  return ['sms', '/sms/templates', 'POST'] as const
}

export function usePostSmsTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sms.templates.post>[0]
      options?: Parameters<typeof client.sms.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.templates.post>[0]
        options?: Parameters<typeof client.sms.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.templates.post>[0]
            options?: Parameters<typeof client.sms.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsTemplatesTemplateIdKey() {
  return ['sms', '/sms/templates/{template_id}', 'PUT'] as const
}

export function usePutSmsTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sms.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sms.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sms.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sms.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sms.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sms.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmsTemplatesTemplateIdKey() {
  return ['sms', '/sms/templates/{template_id}', 'DELETE'] as const
}

export function useDeleteSmsTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmsTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sms.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsMessageIdCancelKey() {
  return ['sms', '/sms/{message_id}/cancel', 'PUT'] as const
}

export function usePutSmsMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsMessageIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sms>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sms>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatisticsSmsKey() {
  return ['statistics', '/statistics/sms'] as const
}

export function useGetStatisticsSms<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.sms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statistics.sms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatisticsSmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statistics.sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatisticsSms<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.sms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statistics.sms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatisticsSmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.statistics.sms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statistics.sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStatisticsVoiceKey() {
  return ['statistics', '/statistics/voice'] as const
}

export function useGetStatisticsVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.voice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statistics.voice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatisticsVoiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statistics.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatisticsVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.voice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.statistics.voice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatisticsVoiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.statistics.voice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.statistics.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSubaccountsKey() {
  return ['subaccounts', '/subaccounts'] as const
}

export function useGetSubaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSubaccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.subaccounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSubaccountsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.subaccounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSubaccountsKey() {
  return ['subaccounts', '/subaccounts', 'POST'] as const
}

export function usePostSubaccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.post>[0]
      options?: Parameters<typeof client.subaccounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.post>[0]
        options?: Parameters<typeof client.subaccounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.post>[0]
            options?: Parameters<typeof client.subaccounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSubaccountsSubaccountIdKey(params: Parameters<typeof client.subaccounts>[0]) {
  return ['subaccounts', '/subaccounts/{subaccount_id}', params] as const
}

export function useGetSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subaccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subaccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubaccountsSubaccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subaccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subaccounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.subaccounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubaccountsSubaccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.subaccounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSubaccountsSubaccountIdKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}', 'PUT'] as const
}

export function usePutSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subaccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subaccounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubaccountsSubaccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.subaccounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.subaccounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSubaccountsSubaccountIdKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}', 'DELETE'] as const
}

export function useDeleteSubaccountsSubaccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subaccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSubaccountsSubaccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSubaccountsSubaccountIdRegenApiKeyKey() {
  return ['subaccounts', '/subaccounts/{subaccount_id}/regen-api-key', 'PUT'] as const
}

export function usePutSubaccountsSubaccountIdRegenApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subaccounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubaccountsSubaccountIdRegenApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[0]
            options?: Parameters<ReturnType<typeof client.subaccounts>['regen-api-key']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .subaccounts(params)
          ['regen-api-key'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTimezonesKey() {
  return ['timezones', '/timezones'] as const
}

export function useGetTimezones<
  TError = Exclude<Awaited<ReturnType<typeof client.timezones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTimezonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTimezones<
  TError = Exclude<Awaited<ReturnType<typeof client.timezones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTimezonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.timezones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVoiceCancelAllKey() {
  return ['voice', '/voice/cancel-all', 'PUT'] as const
}

export function usePutVoiceCancelAll<
  TError = Exclude<Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.voice)['cancel-all']['put']>[0]
      options?: Parameters<(typeof client.voice)['cancel-all']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceCancelAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.voice)['cancel-all']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.voice)['cancel-all']['put']>[0]
        options?: Parameters<(typeof client.voice)['cancel-all']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.voice)['cancel-all']['put']>[0]
            options?: Parameters<(typeof client.voice)['cancel-all']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice['cancel-all'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceLangKey() {
  return ['voice', '/voice/lang'] as const
}

export function useGetVoiceLang<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.lang.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.voice.lang.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVoiceLangKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.lang.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceLang<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.lang.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.voice.lang.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVoiceLangKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.voice.lang.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.lang.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoicePriceKey() {
  return ['voice', '/voice/price', 'POST'] as const
}

export function usePostVoicePrice<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.price.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.price.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.voice.price.post>[0]
      options?: Parameters<typeof client.voice.price.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoicePriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voice.price.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.voice.price.post>[0]
        options?: Parameters<typeof client.voice.price.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.voice.price.post>[0]
            options?: Parameters<typeof client.voice.price.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice.price.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceReceiptsKey() {
  return ['voice', '/voice/receipts'] as const
}

export function useGetVoiceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.voice.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVoiceReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.voice.receipts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVoiceReceiptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.voice.receipts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceReceiptsKey() {
  return ['voice', '/voice/receipts', 'POST'] as const
}

export function usePostVoiceReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.receipts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.receipts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.voice.receipts.post>[0]
      options?: Parameters<typeof client.voice.receipts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceReceiptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voice.receipts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.voice.receipts.post>[0]
        options?: Parameters<typeof client.voice.receipts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.voice.receipts.post>[0]
            options?: Parameters<typeof client.voice.receipts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice.receipts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVoiceReceiptsMessageIdKey(
  params: Parameters<typeof client.voice.receipts>[0],
) {
  return ['voice', '/voice/receipts/{message_id}', params] as const
}

export function useGetVoiceReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.voice.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.voice.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVoiceReceiptsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.voice.receipts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.voice.receipts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVoiceReceiptsMessageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice.receipts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.voice.receipts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVoiceSendKey() {
  return ['voice', '/voice/send', 'POST'] as const
}

export function usePostVoiceSend<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.voice.send.post>[0]
      options?: Parameters<typeof client.voice.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voice.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.voice.send.post>[0]
        options?: Parameters<typeof client.voice.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.voice.send.post>[0]
            options?: Parameters<typeof client.voice.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVoiceMessageIdCancelKey() {
  return ['voice', '/voice/{message_id}/cancel', 'PUT'] as const
}

export function usePutVoiceMessageIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.voice>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVoiceMessageIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.voice>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.voice>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
