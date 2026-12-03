import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAutomationKey() {
  return ['automation'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getCorporateKey() {
  return ['corporate'] as const
}

export function getCouponCollectionsKey() {
  return ['couponCollections'] as const
}

export function getCouponsKey() {
  return ['coupons'] as const
}

export function getCrmKey() {
  return ['crm'] as const
}

export function getEcommerceKey() {
  return ['ecommerce'] as const
}

export function getEmailCampaignsKey() {
  return ['emailCampaigns'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFeedsKey() {
  return ['feeds'] as const
}

export function getInboundKey() {
  return ['inbound'] as const
}

export function getLoyaltyKey() {
  return ['loyalty'] as const
}

export function getObjectsKey() {
  return ['objects'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getProcessesKey() {
  return ['processes'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSendersKey() {
  return ['senders'] as const
}

export function getSmsCampaignsKey() {
  return ['smsCampaigns'] as const
}

export function getSmtpKey() {
  return ['smtp'] as const
}

export function getTransactionalSMSKey() {
  return ['transactionalSMS'] as const
}

export function getWalletKey() {
  return ['wallet'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getWhatsappCampaignsKey() {
  return ['whatsappCampaigns'] as const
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

export function getPostCorporateGroupKey() {
  return ['corporate', '/corporate/group', 'POST'] as const
}

export function usePostCorporateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.group.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.group.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.group.post>[0]
      options?: Parameters<typeof client.corporate.group.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.corporate.group.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.group.post>[0]
        options?: Parameters<typeof client.corporate.group.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.group.post>[0]
            options?: Parameters<typeof client.corporate.group.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.group.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCorporateGroupUnlinkGroupIdSubAccountsKey() {
  return ['corporate', '/corporate/group/unlink/{groupId}/subAccounts', 'PUT'] as const
}

export function usePutCorporateGroupUnlinkGroupIdSubAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group.unlink>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateGroupUnlinkGroupIdSubAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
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
              ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.group
          .unlink(params)
          .subAccounts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCorporateGroupIdKey(params: Parameters<typeof client.corporate.group>[0]) {
  return ['corporate', '/corporate/group/{id}', params] as const
}

export function useGetCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.group(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCorporateGroupIdKey() {
  return ['corporate', '/corporate/group/{id}', 'PUT'] as const
}

export function usePutCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.group>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.group>['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.group>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.corporate.group>['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.group>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.group(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCorporateGroupIdKey() {
  return ['corporate', '/corporate/group/{id}', 'DELETE'] as const
}

export function useDeleteCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCorporateGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.group(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCorporateGroupsKey() {
  return ['corporate', '/corporate/groups'] as const
}

export function useGetCorporateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCorporateGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCorporateGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCorporateInvitedUsersKey(
  options?: Parameters<typeof client.corporate.invited.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['corporate', '/corporate/invited/users', keyArgs] as const
}

export function useGetCorporateInvitedUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.invited.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.invited.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateInvitedUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.invited.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateInvitedUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.invited.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.invited.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateInvitedUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.invited.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCorporateIpKey() {
  return ['corporate', '/corporate/ip'] as const
}

export function useGetCorporateIp<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.ip.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCorporateIpKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.ip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateIp<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.ip.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCorporateIpKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.ip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCorporateMasterAccountKey() {
  return ['corporate', '/corporate/masterAccount'] as const
}

export function useGetCorporateMasterAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.masterAccount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.masterAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateMasterAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.masterAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateMasterAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.masterAccount.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.corporate.masterAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateMasterAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.masterAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCorporateSsoTokenKey() {
  return ['corporate', '/corporate/ssoToken', 'POST'] as const
}

export function usePostCorporateSsoToken<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.ssoToken.post>[0]
      options?: Parameters<typeof client.corporate.ssoToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateSsoTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.ssoToken.post>[0]
        options?: Parameters<typeof client.corporate.ssoToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.ssoToken.post>[0]
            options?: Parameters<typeof client.corporate.ssoToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.ssoToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCorporateSubAccountKey(
  options: Parameters<typeof client.corporate.subAccount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['corporate', '/corporate/subAccount', keyArgs] as const
}

export function useGetCorporateSubAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.subAccount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.corporate.subAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateSubAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.corporate.subAccount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.subAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateSubAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.subAccount.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.corporate.subAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateSubAccountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.corporate.subAccount.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.subAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCorporateSubAccountKey() {
  return ['corporate', '/corporate/subAccount', 'POST'] as const
}

export function usePostCorporateSubAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.corporate.subAccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccount.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateSubAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccount.post>[0]
        options?: Parameters<typeof client.corporate.subAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccount.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCorporateSubAccountIpAssociateKey() {
  return ['corporate', '/corporate/subAccount/ip/associate', 'POST'] as const
}

export function usePostCorporateSubAccountIpAssociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccount.ip.associate.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.ip.associate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateSubAccountIpAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccount.ip.associate.post>[0]
        options?: Parameters<typeof client.corporate.subAccount.ip.associate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccount.ip.associate.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.ip.associate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccount.ip.associate.post(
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

export function getPutCorporateSubAccountIpDissociateKey() {
  return ['corporate', '/corporate/subAccount/ip/dissociate', 'PUT'] as const
}

export function usePutCorporateSubAccountIpDissociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[0]
      options?: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateSubAccountIpDissociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[0]
        options?: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[0]
            options?: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccount.ip.dissociate.put(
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

export function getPostCorporateSubAccountKeyKey() {
  return ['corporate', '/corporate/subAccount/key', 'POST'] as const
}

export function usePostCorporateSubAccountKey<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccount.key.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.key.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateSubAccountKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccount.key.post>[0]
        options?: Parameters<typeof client.corporate.subAccount.key.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccount.key.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.key.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccount.key.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCorporateSubAccountSsoTokenKey() {
  return ['corporate', '/corporate/subAccount/ssoToken', 'POST'] as const
}

export function usePostCorporateSubAccountSsoToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccount.ssoToken.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.ssoToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateSubAccountSsoTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccount.ssoToken.post>[0]
        options?: Parameters<typeof client.corporate.subAccount.ssoToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccount.ssoToken.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.ssoToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccount.ssoToken.post(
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

export function getGetCorporateSubAccountIdKey(
  params: Parameters<typeof client.corporate.subAccount>[0],
) {
  return ['corporate', '/corporate/subAccount/{id}', params] as const
}

export function useGetCorporateSubAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateSubAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.subAccount(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateSubAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateSubAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.subAccount(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCorporateSubAccountIdKey() {
  return ['corporate', '/corporate/subAccount/{id}', 'DELETE'] as const
}

export function useDeleteCorporateSubAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCorporateSubAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate
          .subAccount(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCorporateSubAccountIdApplicationsToggleKey() {
  return ['corporate', '/corporate/subAccount/{id}/applications/toggle', 'PUT'] as const
}

export function usePutCorporateSubAccountIdApplicationsToggle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateSubAccountIdApplicationsToggleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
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
              ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate
          .subAccount(params)
          .applications.toggle.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCorporateSubAccountIdPlanKey() {
  return ['corporate', '/corporate/subAccount/{id}/plan', 'PUT'] as const
}

export function usePutCorporateSubAccountIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateSubAccountIdPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate
          .subAccount(params)
          .plan.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCorporateSubAccountsPlanKey() {
  return ['corporate', '/corporate/subAccounts/plan', 'PUT'] as const
}

export function usePutCorporateSubAccountsPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.subAccounts.plan.put>[0]
      options?: Parameters<typeof client.corporate.subAccounts.plan.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateSubAccountsPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.subAccounts.plan.put>[0]
        options?: Parameters<typeof client.corporate.subAccounts.plan.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.subAccounts.plan.put>[0]
            options?: Parameters<typeof client.corporate.subAccounts.plan.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.subAccounts.plan.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCorporateUserInvitationSendKey() {
  return ['corporate', '/corporate/user/invitation/send', 'POST'] as const
}

export function usePostCorporateUserInvitationSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.corporate.user.invitation.send.post>[0]
      options?: Parameters<typeof client.corporate.user.invitation.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCorporateUserInvitationSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.corporate.user.invitation.send.post>[0]
        options?: Parameters<typeof client.corporate.user.invitation.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.corporate.user.invitation.send.post>[0]
            options?: Parameters<typeof client.corporate.user.invitation.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.user.invitation.send.post(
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

export function getPutCorporateUserInvitationActionEmailKey() {
  return ['corporate', '/corporate/user/invitation/{action}/{email}', 'PUT'] as const
}

export function usePutCorporateUserInvitationActionEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.corporate.user.invitation>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateUserInvitationActionEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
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
              ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.user
          .invitation(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCorporateUserRevokeEmailKey() {
  return ['corporate', '/corporate/user/revoke/{email}', 'DELETE'] as const
}

export function useDeleteCorporateUserRevokeEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user.revoke>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCorporateUserRevokeEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate.user
          .revoke(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCorporateUserEmailPermissionsKey(
  params: Parameters<typeof client.corporate.user>[0],
) {
  return ['corporate', '/corporate/user/{email}/permissions', params] as const
}

export function useGetCorporateUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateUserEmailPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.user(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCorporateUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCorporateUserEmailPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.corporate.user(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCorporateUserEmailPermissionsKey() {
  return ['corporate', '/corporate/user/{email}/permissions', 'PUT'] as const
}

export function usePutCorporateUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCorporateUserEmailPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.corporate
          .user(params)
          .permissions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationActivitiesKey(
  options?: Parameters<typeof client.organization.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/activities', keyArgs] as const
}

export function useGetOrganizationActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.activities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organization.activities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.activities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organization.activities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationInvitedUsersKey() {
  return ['organization', '/organization/invited/users'] as const
}

export function useGetOrganizationInvitedUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.invited.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.invited.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationInvitedUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organization.invited.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.invited.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationInvitedUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.invited.users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.invited.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationInvitedUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organization.invited.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.invited.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationRolesKey(
  options?: Parameters<typeof client.organization.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/roles', keyArgs] as const
}

export function useGetOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organization.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationRolesKey() {
  return ['organization', '/organization/roles', 'POST'] as const
}

export function usePostOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organization.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.roles.post>[0]
      options?: Parameters<typeof client.organization.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organization.roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.roles.post>[0]
        options?: Parameters<typeof client.organization.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.roles.post>[0]
            options?: Parameters<typeof client.organization.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationRolesRoleIdKey(
  params: Parameters<typeof client.organization.roles>[0],
) {
  return ['organization', '/organization/roles/{roleId}', params] as const
}

export function useGetOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationRolesRoleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationRolesRoleIdKey() {
  return ['organization', '/organization/roles/{roleId}', 'PUT'] as const
}

export function usePutOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organization.roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organization.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organization.roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organization.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organization.roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.roles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationRolesRoleIdKey() {
  return ['organization', '/organization/roles/{roleId}', 'DELETE'] as const
}

export function useDeleteOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationRolesRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization
          .roles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationUserInvitationRevokeEmailKey() {
  return ['organization', '/organization/user/invitation/revoke/{email}', 'PUT'] as const
}

export function usePutOrganizationUserInvitationRevokeEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user.invitation.revoke>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization.user.invitation.revoke>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organization.user.invitation.revoke>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationUserInvitationRevokeEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organization.user.invitation.revoke>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organization.user.invitation.revoke>['put']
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
              ReturnType<typeof client.organization.user.invitation.revoke>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organization.user.invitation.revoke>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.user.invitation
          .revoke(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationUserInvitationSendKey() {
  return ['organization', '/organization/user/invitation/send', 'POST'] as const
}

export function usePostOrganizationUserInvitationSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.user.invitation.send.post>[0]
      options?: Parameters<typeof client.organization.user.invitation.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationUserInvitationSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.user.invitation.send.post>[0]
        options?: Parameters<typeof client.organization.user.invitation.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.user.invitation.send.post>[0]
            options?: Parameters<typeof client.organization.user.invitation.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.user.invitation.send.post(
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

export function getPutOrganizationUserInvitationActionEmailKey() {
  return ['organization', '/organization/user/invitation/{action}/{email}', 'PUT'] as const
}

export function usePutOrganizationUserInvitationActionEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.organization.user.invitation>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationUserInvitationActionEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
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
              ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.user
          .invitation(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationUserUpdatePermissionsKey() {
  return ['organization', '/organization/user/update/permissions', 'POST'] as const
}

export function usePostOrganizationUserUpdatePermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organization.user.update.permissions.post>[0]
      options?: Parameters<typeof client.organization.user.update.permissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationUserUpdatePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organization.user.update.permissions.post>[0]
        options?: Parameters<typeof client.organization.user.update.permissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organization.user.update.permissions.post>[0]
            options?: Parameters<typeof client.organization.user.update.permissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organization.user.update.permissions.post(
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

export function getGetOrganizationUserEmailPermissionsKey(
  params: Parameters<typeof client.organization.user>[0],
) {
  return ['organization', '/organization/user/{email}/permissions', params] as const
}

export function useGetOrganizationUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationUserEmailPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization
          .user(params)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationUserEmailPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organization
          .user(params)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProcessesKey(options?: Parameters<typeof client.processes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['processes', '/processes', keyArgs] as const
}

export function useGetProcesses<
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.processes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcessesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.processes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProcesses<
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.processes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcessesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.processes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProcessesProcessIdKey(params: Parameters<typeof client.processes>[0]) {
  return ['processes', '/processes/{processId}', params] as const
}

export function useGetProcessesProcessId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.processes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.processes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcessesProcessIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.processes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProcessesProcessId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.processes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.processes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProcessesProcessIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.processes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSendersKey(options?: Parameters<typeof client.senders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senders', '/senders', keyArgs] as const
}

export function useGetSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSendersKey() {
  return ['senders', '/senders', 'POST'] as const
}

export function usePostSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.post>[0]
      options?: Parameters<typeof client.senders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.post>[0]
        options?: Parameters<typeof client.senders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.post>[0]
            options?: Parameters<typeof client.senders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersDomainsKey() {
  return ['senders', '/senders/domains'] as const
}

export function useGetSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSendersDomainsKey() {
  return ['senders', '/senders/domains', 'POST'] as const
}

export function usePostSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.domains.post>[0]
      options?: Parameters<typeof client.senders.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.domains.post>[0]
        options?: Parameters<typeof client.senders.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.domains.post>[0]
            options?: Parameters<typeof client.senders.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersDomainsDomainNameKey(
  params: Parameters<typeof client.senders.domains>[0],
) {
  return ['senders', '/senders/domains/{domainName}', params] as const
}

export function useGetSendersDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersDomainsDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendersDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersDomainsDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSendersDomainsDomainNameKey() {
  return ['senders', '/senders/domains/{domainName}', 'DELETE'] as const
}

export function useDeleteSendersDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSendersDomainsDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.domains(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSendersDomainsDomainNameAuthenticateKey() {
  return ['senders', '/senders/domains/{domainName}/authenticate', 'PUT'] as const
}

export function usePutSendersDomainsDomainNameAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSendersDomainsDomainNameAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.senders.domains>['authenticate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.senders
          .domains(params)
          .authenticate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersIpsKey() {
  return ['senders', '/senders/ips'] as const
}

export function useGetSendersIps<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersIpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendersIps<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.senders.ips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSendersIpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders.ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSendersSenderIdKey() {
  return ['senders', '/senders/{senderId}', 'PUT'] as const
}

export function usePutSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSendersSenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.senders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSendersSenderIdKey() {
  return ['senders', '/senders/{senderId}', 'DELETE'] as const
}

export function useDeleteSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSendersSenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSendersSenderIdIpsKey(params: Parameters<typeof client.senders>[0]) {
  return ['senders', '/senders/{senderId}/ips', params] as const
}

export function useGetSendersSenderIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersSenderIdIpsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders(params).ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSendersSenderIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSendersSenderIdIpsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.senders(params).ips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSendersSenderIdValidateKey() {
  return ['senders', '/senders/{senderId}/validate', 'PUT'] as const
}

export function usePutSendersSenderIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['validate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSendersSenderIdValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.senders>['validate']['put']>[0]
        options?: Parameters<ReturnType<typeof client.senders>['validate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.senders>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['validate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders(params).validate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function useGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksExportKey() {
  return ['webhooks', '/webhooks/export', 'POST'] as const
}

export function usePostWebhooksExport<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.export.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.export.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.export.post>[0]
      options?: Parameters<typeof client.webhooks.export.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.export.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.export.post>[0]
        options?: Parameters<typeof client.webhooks.export.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.export.post>[0]
            options?: Parameters<typeof client.webhooks.export.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhooksWebhookIdKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function useGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'PUT'] as const
}

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksWebhookIdKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeedsKey(options?: Parameters<typeof client.feeds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds', keyArgs] as const
}

export function useGetFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeedsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.feeds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeedsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFeedsKey() {
  return ['feeds', '/feeds', 'POST'] as const
}

export function usePostFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.feeds.post>[0]
      options?: Parameters<typeof client.feeds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFeedsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.feeds.post>[0]
        options?: Parameters<typeof client.feeds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.feeds.post>[0]
            options?: Parameters<typeof client.feeds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFeedsUuidKey(params: Parameters<typeof client.feeds>[0]) {
  return ['feeds', '/feeds/{uuid}', params] as const
}

export function useGetFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeedsUuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFeedsUuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.feeds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFeedsUuidKey() {
  return ['feeds', '/feeds/{uuid}', 'PUT'] as const
}

export function usePutFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.feeds>['put']>[0]
        options?: Parameters<ReturnType<typeof client.feeds>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFeedsUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.feeds>['put']>[0]
        options?: Parameters<ReturnType<typeof client.feeds>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.feeds>['put']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFeedsUuidKey() {
  return ['feeds', '/feeds/{uuid}', 'DELETE'] as const
}

export function useDeleteFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFeedsUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.feeds(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostObjectsObjectTypeBatchUpsertKey() {
  return ['objects', '/objects/{object_type}/batch/upsert', 'POST'] as const
}

export function usePostObjectsObjectTypeBatchUpsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsObjectTypeBatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .objects(params)
          .batch.upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObjectsObjectTypeRecordsKey(
  params: Parameters<typeof client.objects>[0],
  options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/records', params, keyArgs] as const
}

export function useGetObjectsObjectTypeRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectTypeRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectsObjectTypeRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectTypeRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostObjectsObjectTypeBatchDeleteKey() {
  return ['objects', '/objects/{object_type}/batch/delete', 'POST'] as const
}

export function usePostObjectsObjectTypeBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsObjectTypeBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .objects(params)
          .batch.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObjectsObjectTypeAssociatedRecordsKey(
  params: Parameters<typeof client.objects>[0],
  options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/associated-records', params, keyArgs] as const
}

export function useGetObjectsObjectTypeAssociatedRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectTypeAssociatedRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .objects(params)
          ['associated-records'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectsObjectTypeAssociatedRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectTypeAssociatedRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .objects(params)
          ['associated-records'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function useGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.post>[0]
        options?: Parameters<typeof client.contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsAttributesKey() {
  return ['contacts', '/contacts/attributes'] as const
}

export function useGetContactsAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.attributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.attributes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.attributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactsAttributesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contacts.attributes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.attributes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.attributes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.attributes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetContactsAttributesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contacts.attributes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsAttributesAttributeCategoryAttributeNameKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'PUT'] as const
}

export function usePutContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsAttributesAttributeCategoryAttributeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .attributes(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsAttributesAttributeCategoryAttributeNameKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'POST'] as const
}

export function usePostContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsAttributesAttributeCategoryAttributeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .attributes(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactsAttributesAttributeCategoryAttributeNameKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'DELETE'] as const
}

export function useDeleteContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactsAttributesAttributeCategoryAttributeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .attributes(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionKey() {
  return [
    'contacts',
    '/contacts/attributes/{attributeType}/{multipleChoiceAttribute}/{multipleChoiceAttributeOption}',
    'DELETE',
  ] as const
}

export function useDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .attributes(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsBatchKey() {
  return ['contacts', '/contacts/batch', 'POST'] as const
}

export function usePostContactsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.batch.post>[0]
      options?: Parameters<typeof client.contacts.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.batch.post>[0]
        options?: Parameters<typeof client.contacts.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.batch.post>[0]
            options?: Parameters<typeof client.contacts.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsDoubleOptinConfirmationKey() {
  return ['contacts', '/contacts/doubleOptinConfirmation', 'POST'] as const
}

export function usePostContactsDoubleOptinConfirmation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[0]
      options?: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsDoubleOptinConfirmationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[0]
        options?: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[0]
            options?: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.doubleOptinConfirmation.post(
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

export function getPostContactsExportKey() {
  return ['contacts', '/contacts/export', 'POST'] as const
}

export function usePostContactsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.export.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.export.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.export.post>[0]
      options?: Parameters<typeof client.contacts.export.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.export.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.export.post>[0]
        options?: Parameters<typeof client.contacts.export.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.export.post>[0]
            options?: Parameters<typeof client.contacts.export.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsFoldersKey(
  options?: Parameters<typeof client.contacts.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/folders', keyArgs] as const
}

export function useGetContactsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsFoldersKey() {
  return ['contacts', '/contacts/folders', 'POST'] as const
}

export function usePostContactsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.folders.post>[0]
      options?: Parameters<typeof client.contacts.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsFoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.folders.post>[0]
        options?: Parameters<typeof client.contacts.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.folders.post>[0]
            options?: Parameters<typeof client.contacts.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsFoldersFolderIdKey(
  params: Parameters<typeof client.contacts.folders>[0],
) {
  return ['contacts', '/contacts/folders/{folderId}', params] as const
}

export function useGetContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersFolderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersFolderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsFoldersFolderIdKey() {
  return ['contacts', '/contacts/folders/{folderId}', 'PUT'] as const
}

export function usePutContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.folders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.folders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.folders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contacts.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.folders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.folders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactsFoldersFolderIdKey() {
  return ['contacts', '/contacts/folders/{folderId}', 'DELETE'] as const
}

export function useDeleteContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactsFoldersFolderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.folders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsFoldersFolderIdListsKey(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/folders/{folderId}/lists', params, keyArgs] as const
}

export function useGetContactsFoldersFolderIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersFolderIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsFoldersFolderIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsFoldersFolderIdListsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.folders(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsImportKey() {
  return ['contacts', '/contacts/import', 'POST'] as const
}

export function usePostContactsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.import.post>[0]
      options?: Parameters<typeof client.contacts.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.import.post>[0]
        options?: Parameters<typeof client.contacts.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.import.post>[0]
            options?: Parameters<typeof client.contacts.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsListsKey(options?: Parameters<typeof client.contacts.lists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists', keyArgs] as const
}

export function useGetContactsLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.lists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsListsKey() {
  return ['contacts', '/contacts/lists', 'POST'] as const
}

export function usePostContactsLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.lists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contacts.lists.post>[0]
      options?: Parameters<typeof client.contacts.lists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contacts.lists.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contacts.lists.post>[0]
        options?: Parameters<typeof client.contacts.lists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contacts.lists.post>[0]
            options?: Parameters<typeof client.contacts.lists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsListsListIdKey(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}', params, keyArgs] as const
}

export function useGetContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsListIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsListsListIdKey() {
  return ['contacts', '/contacts/lists/{listId}', 'PUT'] as const
}

export function usePutContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contacts.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.lists>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.lists(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactsListsListIdKey() {
  return ['contacts', '/contacts/lists/{listId}', 'DELETE'] as const
}

export function useDeleteContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactsListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts.lists(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsListsListIdContactsKey(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}/contacts', params, keyArgs] as const
}

export function useGetContactsListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsListIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsListsListIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsListsListIdContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.lists(params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsListsListIdContactsAddKey() {
  return ['contacts', '/contacts/lists/{listId}/contacts/add', 'POST'] as const
}

export function usePostContactsListsListIdContactsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsListsListIdContactsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.contacts.lists>['contacts']['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .lists(params)
          .contacts.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactsListsListIdContactsRemoveKey() {
  return ['contacts', '/contacts/lists/{listId}/contacts/remove', 'POST'] as const
}

export function usePostContactsListsListIdContactsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsListsListIdContactsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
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
              ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts
          .lists(params)
          .contacts.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsSegmentsKey(
  options?: Parameters<typeof client.contacts.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/segments', keyArgs] as const
}

export function useGetContactsSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.contacts.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsSegmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactsConsentGroupsKey(
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/consent-groups', keyArgs] as const
}

export function useGetContactsConsentGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsConsentGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts['consent-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsConsentGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsConsentGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts['consent-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsConsentGroupsKey() {
  return ['contacts', '/contacts/consent-groups', 'POST'] as const
}

export function usePostContactsConsentGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contacts)['consent-groups']['post']>[0]
      options?: Parameters<(typeof client.contacts)['consent-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsConsentGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contacts)['consent-groups']['post']>[0]
        options?: Parameters<(typeof client.contacts)['consent-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contacts)['consent-groups']['post']>[0]
            options?: Parameters<(typeof client.contacts)['consent-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts['consent-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsConsentGroupsIdKey(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
) {
  return ['contacts', '/contacts/consent-groups/{id}', params] as const
}

export function useGetContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsConsentGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts['consent-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsConsentGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts['consent-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsConsentGroupsIdKey() {
  return ['contacts', '/contacts/consent-groups/{id}', 'PUT'] as const
}

export function usePutContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsConsentGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts['consent-groups'](params).put(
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

export function getDeleteContactsConsentGroupsIdKey() {
  return ['contacts', '/contacts/consent-groups/{id}', 'DELETE'] as const
}

export function useDeleteContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactsConsentGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.contacts)['consent-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts['consent-groups'](params).delete(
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

export function getGetContactsIdentifierKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}', params, keyArgs] as const
}

export function useGetContactsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsIdentifierKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsIdentifierKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutContactsIdentifierKey() {
  return ['contacts', '/contacts/{identifier}', 'PUT'] as const
}

export function usePutContactsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactsIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteContactsIdentifierKey() {
  return ['contacts', '/contacts/{identifier}', 'DELETE'] as const
}

export function useDeleteContactsIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactsIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsIdentifierCampaignStatsKey(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}/campaignStats', params, keyArgs] as const
}

export function useGetContactsIdentifierCampaignStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsIdentifierCampaignStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params).campaignStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsIdentifierCampaignStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsIdentifierCampaignStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params).campaignStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsAgentOnlinePingKey() {
  return ['conversations', '/conversations/agentOnlinePing', 'POST'] as const
}

export function usePostConversationsAgentOnlinePing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.agentOnlinePing.post>[0]
      options?: Parameters<typeof client.conversations.agentOnlinePing.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsAgentOnlinePingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.agentOnlinePing.post>[0]
        options?: Parameters<typeof client.conversations.agentOnlinePing.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.agentOnlinePing.post>[0]
            options?: Parameters<typeof client.conversations.agentOnlinePing.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.agentOnlinePing.post(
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

export function getPostConversationsMessagesKey() {
  return ['conversations', '/conversations/messages', 'POST'] as const
}

export function usePostConversationsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.messages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.messages.post>[0]
      options?: Parameters<typeof client.conversations.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.messages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.messages.post>[0]
        options?: Parameters<typeof client.conversations.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.messages.post>[0]
            options?: Parameters<typeof client.conversations.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsMessagesIdKey(
  params: Parameters<typeof client.conversations.messages>[0],
) {
  return ['conversations', '/conversations/messages/{id}', params] as const
}

export function useGetConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMessagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.messages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConversationsMessagesIdKey() {
  return ['conversations', '/conversations/messages/{id}', 'PUT'] as const
}

export function usePutConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.messages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.messages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.messages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.messages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.messages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .messages(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsMessagesIdKey() {
  return ['conversations', '/conversations/messages/{id}', 'DELETE'] as const
}

export function useDeleteConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .messages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsPushedMessagesKey() {
  return ['conversations', '/conversations/pushedMessages', 'POST'] as const
}

export function usePostConversationsPushedMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.pushedMessages.post>[0]
      options?: Parameters<typeof client.conversations.pushedMessages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsPushedMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.pushedMessages.post>[0]
        options?: Parameters<typeof client.conversations.pushedMessages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.pushedMessages.post>[0]
            options?: Parameters<typeof client.conversations.pushedMessages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.pushedMessages.post(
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

export function getGetConversationsPushedMessagesIdKey(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
) {
  return ['conversations', '/conversations/pushedMessages/{id}', params] as const
}

export function useGetConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsPushedMessagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.pushedMessages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsPushedMessagesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.conversations.pushedMessages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutConversationsPushedMessagesIdKey() {
  return ['conversations', '/conversations/pushedMessages/{id}', 'PUT'] as const
}

export function usePutConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsPushedMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .pushedMessages(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteConversationsPushedMessagesIdKey() {
  return ['conversations', '/conversations/pushedMessages/{id}', 'DELETE'] as const
}

export function useDeleteConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConversationsPushedMessagesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.pushedMessages>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations
          .pushedMessages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutConversationsVisitorGroupKey() {
  return ['conversations', '/conversations/visitorGroup', 'PUT'] as const
}

export function usePutConversationsVisitorGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.conversations.visitorGroup.put>[0]
      options?: Parameters<typeof client.conversations.visitorGroup.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutConversationsVisitorGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.conversations.visitorGroup.put>[0]
        options?: Parameters<typeof client.conversations.visitorGroup.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.conversations.visitorGroup.put>[0]
            options?: Parameters<typeof client.conversations.visitorGroup.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.conversations.visitorGroup.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoriesKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function useGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCategoriesKey() {
  return ['categories', '/categories', 'POST'] as const
}

export function usePostCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.categories.post>[0]
      options?: Parameters<typeof client.categories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.categories.post>[0]
        options?: Parameters<typeof client.categories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.categories.post>[0]
            options?: Parameters<typeof client.categories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCategoriesBatchKey() {
  return ['categories', '/categories/batch', 'POST'] as const
}

export function usePostCategoriesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.categories.batch.post>[0]
      options?: Parameters<typeof client.categories.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoriesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.categories.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.categories.batch.post>[0]
        options?: Parameters<typeof client.categories.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.categories.batch.post>[0]
            options?: Parameters<typeof client.categories.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.categories.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoriesIdKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{id}', params] as const
}

export function useGetCategoriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCategoriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCategoriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCouponCollectionsKey(
  options?: Parameters<typeof client.couponCollections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['couponCollections', '/couponCollections', keyArgs] as const
}

export function useGetCouponCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.couponCollections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.couponCollections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCouponCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.couponCollections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.couponCollections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCouponCollectionsKey() {
  return ['couponCollections', '/couponCollections', 'POST'] as const
}

export function usePostCouponCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.couponCollections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.couponCollections.post>[0]
      options?: Parameters<typeof client.couponCollections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCouponCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.couponCollections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.couponCollections.post>[0]
        options?: Parameters<typeof client.couponCollections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.couponCollections.post>[0]
            options?: Parameters<typeof client.couponCollections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.couponCollections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCouponCollectionsIdKey(
  params: Parameters<typeof client.couponCollections>[0],
) {
  return ['couponCollections', '/couponCollections/{id}', params] as const
}

export function useGetCouponCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.couponCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCouponCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCouponCollectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.couponCollections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCouponCollectionsIdKey() {
  return ['couponCollections', '/couponCollections/{id}', 'PATCH'] as const
}

export function usePatchCouponCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.couponCollections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.couponCollections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCouponCollectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.couponCollections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.couponCollections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.couponCollections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.couponCollections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.couponCollections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCouponsKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function usePostCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.coupons.post>[0]
      options?: Parameters<typeof client.coupons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.coupons.post>[0]
        options?: Parameters<typeof client.coupons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.coupons.post>[0]
            options?: Parameters<typeof client.coupons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.coupons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEcommerceActivateKey() {
  return ['ecommerce', '/ecommerce/activate', 'POST'] as const
}

export function usePostEcommerceActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.activate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ecommerce.activate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.ecommerce.activate.post>[0]
      options?: Parameters<typeof client.ecommerce.activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEcommerceActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ecommerce.activate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.ecommerce.activate.post>[0]
        options?: Parameters<typeof client.ecommerce.activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.ecommerce.activate.post>[0]
            options?: Parameters<typeof client.ecommerce.activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerce.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEcommerceAttributionMetricsKey(
  options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/attribution/metrics', keyArgs] as const
}

export function useGetEcommerceAttributionMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcommerceAttributionMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcommerceAttributionMetricsConversionSourceConversionSourceIdKey(
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/metrics/{conversionSource}/{conversionSourceId}',
    params,
    params2,
  ] as const
}

export function useGetEcommerceAttributionMetricsConversionSourceConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionMetricsConversionSourceConversionSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution
          .metrics(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcommerceAttributionMetricsConversionSourceConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionMetricsConversionSourceConversionSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution
          .metrics(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcommerceAttributionProductsConversionSourceConversionSourceIdKey(
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/products/{conversionSource}/{conversionSourceId}',
    params,
    params2,
  ] as const
}

export function useGetEcommerceAttributionProductsConversionSourceConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionProductsConversionSourceConversionSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution
          .products(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcommerceAttributionProductsConversionSourceConversionSourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceAttributionProductsConversionSourceConversionSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.attribution
          .products(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEcommerceConfigDisplayCurrencyKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency'] as const
}

export function useGetEcommerceConfigDisplayCurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceConfigDisplayCurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.config.displayCurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEcommerceConfigDisplayCurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEcommerceConfigDisplayCurrencyKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ecommerce.config.displayCurrency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEcommerceConfigDisplayCurrencyKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency', 'POST'] as const
}

export function usePostEcommerceConfigDisplayCurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerce.config.displayCurrency.post>[0]
      options?: Parameters<typeof client.ecommerce.config.displayCurrency.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEcommerceConfigDisplayCurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerce.config.displayCurrency.post>[0]
        options?: Parameters<typeof client.ecommerce.config.displayCurrency.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerce.config.displayCurrency.post>[0]
            options?: Parameters<typeof client.ecommerce.config.displayCurrency.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerce.config.displayCurrency.post(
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

export function getGetOrdersKey(options?: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders', keyArgs] as const
}

export function useGetOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersStatusKey() {
  return ['orders', '/orders/status', 'POST'] as const
}

export function usePostOrdersStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.status.post>[0]
      options?: Parameters<typeof client.orders.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.status.post>[0]
        options?: Parameters<typeof client.orders.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.status.post>[0]
            options?: Parameters<typeof client.orders.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersStatusBatchKey() {
  return ['orders', '/orders/status/batch', 'POST'] as const
}

export function usePostOrdersStatusBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.status.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.status.batch.post>[0]
      options?: Parameters<typeof client.orders.status.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersStatusBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.status.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.status.batch.post>[0]
        options?: Parameters<typeof client.orders.status.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.status.batch.post>[0]
            options?: Parameters<typeof client.orders.status.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.status.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsRequestsKey() {
  return ['payments', '/payments/requests', 'POST'] as const
}

export function usePostPaymentsRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.requests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.requests.post>[0]
      options?: Parameters<typeof client.payments.requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.requests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.requests.post>[0]
        options?: Parameters<typeof client.payments.requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.requests.post>[0]
            options?: Parameters<typeof client.payments.requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentsRequestsIdKey(
  params: Parameters<typeof client.payments.requests>[0],
) {
  return ['payments', '/payments/requests/{id}', params] as const
}

export function useGetPaymentsRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentsRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentsRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.payments.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePaymentsRequestsIdKey() {
  return ['payments', '/payments/requests/{id}', 'DELETE'] as const
}

export function useDeletePaymentsRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePaymentsRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.requests(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductsKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function useGetProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductsKey() {
  return ['products', '/products', 'POST'] as const
}

export function usePostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.products.post>[0]
      options?: Parameters<typeof client.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.products.post>[0]
        options?: Parameters<typeof client.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductsBatchKey() {
  return ['products', '/products/batch', 'POST'] as const
}

export function usePostProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.products.batch.post>[0]
      options?: Parameters<typeof client.products.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.products.batch.post>[0]
        options?: Parameters<typeof client.products.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.products.batch.post>[0]
            options?: Parameters<typeof client.products.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.products.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductsIdKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{id}', params] as const
}

export function useGetProductsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductsIdAlertsTypeKey() {
  return ['products', '/products/{id}/alerts/{type}', 'POST'] as const
}

export function usePostProductsIdAlertsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.products>[0],
  params2: Parameters<ReturnType<typeof client.products>['alerts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductsIdAlertsTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.products>['alerts']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .products(params)
          .alerts(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventsKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function useGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEventsKey() {
  return ['events', '/events', 'POST'] as const
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.post>[0]
        options?: Parameters<typeof client.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEventsBatchKey() {
  return ['events', '/events/batch', 'POST'] as const
}

export function usePostEventsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.events.batch.post>[0]
      options?: Parameters<typeof client.events.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEventsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.events.batch.post>[0]
        options?: Parameters<typeof client.events.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.events.batch.post>[0]
            options?: Parameters<typeof client.events.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.events.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInboundEventsKey(options?: Parameters<typeof client.inbound.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound', '/inbound/events', keyArgs] as const
}

export function useGetInboundEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.inbound.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInboundEventsUuidKey(params: Parameters<typeof client.inbound.events>[0]) {
  return ['inbound', '/inbound/events/{uuid}', params] as const
}

export function useGetInboundEventsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundEventsUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundEventsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundEventsUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInboundAttachmentsDownloadTokenKey(
  params: Parameters<typeof client.inbound.attachments>[0],
) {
  return ['inbound', '/inbound/attachments/{downloadToken}', params] as const
}

export function useGetInboundAttachmentsDownloadToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.attachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAttachmentsDownloadTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.attachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInboundAttachmentsDownloadToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.attachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInboundAttachmentsDownloadTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.inbound.attachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidActiveBalanceKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/balance/programs/{pid}/active-balance', params, keyArgs] as const
}

export function useGetLoyaltyBalanceProgramsPidActiveBalance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidActiveBalanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['active-balance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidActiveBalance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidActiveBalanceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['active-balance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidBalanceDefinitionsKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions',
    params,
    keyArgs,
  ] as const
}

export function useGetLoyaltyBalanceProgramsPidBalanceDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidBalanceDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/balance-definitions', 'POST'] as const
}

export function usePostLoyaltyBalanceProgramsPidBalanceDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidBalanceDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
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
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}', 'PUT'] as const
}

export function usePutLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['put']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    'DELETE',
  ] as const
}

export function useDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits',
    'POST',
  ] as const
}

export function usePostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimits<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
        >['limits']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .limits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
        >['limits']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .limits(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
        >['limits']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .limits(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    'PUT',
  ] as const
}

export function usePutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
                >['limits']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
                >['limits']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .limits(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    'DELETE',
  ] as const
}

export function useDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
          >['limits']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
              >['limits']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
            >['limits']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
                >['limits']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
                >['limits']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['balance-definitions'](params2)
          .limits(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidContactBalancesKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/balance/programs/{pid}/contact-balances', params, keyArgs] as const
}

export function useGetLoyaltyBalanceProgramsPidContactBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidContactBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['contact-balances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidContactBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidContactBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['contact-balances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidCreateOrderKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/create-order', 'POST'] as const
}

export function usePostLoyaltyBalanceProgramsPidCreateOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidCreateOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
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
              ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['create-order'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidSubscriptionsCidBalancesKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
    >['balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
        >['balances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
      >['balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidSubscriptionsCidBalancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .subscriptions(params2)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
        >['balances']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
      >['balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidSubscriptionsCidBalancesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .subscriptions(params2)
          .balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
    'POST',
  ] as const
}

export function usePostLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
        >['balances']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
          >['balances']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
          >['balances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
            >['balances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
          >['balances']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
          >['balances']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
              >['balances']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
              >['balances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .subscriptions(params2)
          .balances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyBalanceProgramsPidTransactionHistoryKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/transaction-history',
    params,
    keyArgs,
  ] as const
}

export function useGetLoyaltyBalanceProgramsPidTransactionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidTransactionHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['transaction-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyBalanceProgramsPidTransactionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyBalanceProgramsPidTransactionHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          ['transaction-history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidTransactionsKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions', 'POST'] as const
}

export function usePostLoyaltyBalanceProgramsPidTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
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
              ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCancelKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions/{tid}/cancel', 'POST'] as const
}

export function usePostLoyaltyBalanceProgramsPidTransactionsTidCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidTransactionsTidCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']
            >['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['cancel']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transactions']
              >['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transactions']
              >['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .transactions(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions/{tid}/complete', 'POST'] as const
}

export function usePostLoyaltyBalanceProgramsPidTransactionsTidComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['transactions']
        >['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.balance.programs>['transactions']
          >['complete']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transactions']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transactions']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.balance
          .programs(params)
          .transactions(params2)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyConfigProgramsKey(
  options?: Parameters<typeof client.loyalty.config.programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/config/programs', keyArgs] as const
}

export function useGetLoyaltyConfigPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loyalty.config.programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyConfigPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loyalty.config.programs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config.programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyConfigProgramsKey() {
  return ['loyalty', '/loyalty/config/programs', 'POST'] as const
}

export function usePostLoyaltyConfigPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.loyalty.config.programs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.loyalty.config.programs.post>[0]
      options?: Parameters<typeof client.loyalty.config.programs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyConfigProgramsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.loyalty.config.programs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.loyalty.config.programs.post>[0]
        options?: Parameters<typeof client.loyalty.config.programs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.loyalty.config.programs.post>[0]
            options?: Parameters<typeof client.loyalty.config.programs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config.programs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyConfigProgramsPidKey(
  params: Parameters<typeof client.loyalty.config.programs>[0],
) {
  return ['loyalty', '/loyalty/config/programs/{pid}', params] as const
}

export function useGetLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsPidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsPidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config.programs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoyaltyConfigProgramsPidKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'PUT'] as const
}

export function usePutLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoyaltyConfigProgramsPidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyConfigProgramsPidKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'DELETE'] as const
}

export function useDeleteLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyConfigProgramsPidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLoyaltyConfigProgramsPidKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'PATCH'] as const
}

export function usePatchLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLoyaltyConfigProgramsPidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyConfigProgramsPidAccountInfoKey(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/config/programs/{pid}/account-info', params, keyArgs] as const
}

export function useGetLoyaltyConfigProgramsPidAccountInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.loyalty.config.programs>['account-info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsPidAccountInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          ['account-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyConfigProgramsPidAccountInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.loyalty.config.programs>['account-info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyConfigProgramsPidAccountInfoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          ['account-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLoyaltyConfigProgramsPidContactCidKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/contact/{cid}', 'DELETE'] as const
}

export function useDeleteLoyaltyConfigProgramsPidContactCid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.config.programs>['contact']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyConfigProgramsPidContactCidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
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
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .contact(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyConfigProgramsPidPublishKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/publish', 'POST'] as const
}

export function usePostLoyaltyConfigProgramsPidPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['publish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyConfigProgramsPidPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['publish']['post']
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
              ReturnType<typeof client.loyalty.config.programs>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyConfigProgramsPidSubscriptionMembersKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscription-members', 'POST'] as const
}

export function usePostLoyaltyConfigProgramsPidSubscriptionMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyConfigProgramsPidSubscriptionMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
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
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          ['subscription-members'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyConfigProgramsPidSubscriptionMembersKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscription-members', 'DELETE'] as const
}

export function useDeleteLoyaltyConfigProgramsPidSubscriptionMembers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyConfigProgramsPidSubscriptionMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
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
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          ['subscription-members'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyConfigProgramsPidSubscriptionsKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscriptions', 'POST'] as const
}

export function usePostLoyaltyConfigProgramsPidSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyConfigProgramsPidSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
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
              ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.config
          .programs(params)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyOfferProgramsPidCodePoolsCpidCodesCountKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
) {
  return [
    'loyalty',
    '/loyalty/offer/programs/{pid}/code-pools/{cpid}/codes-count',
    params,
    params2,
  ] as const
}

export function useGetLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.offer.programs>['code-pools']
        >['codes-count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['code-pools']
            >['codes-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.offer.programs>['code-pools']
      >['codes-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidCodePoolsCpidCodesCountKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['code-pools']
            >['codes-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          ['code-pools'](params2)
          ['codes-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.offer.programs>['code-pools']
        >['codes-count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['code-pools']
            >['codes-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.offer.programs>['code-pools']
      >['codes-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidCodePoolsCpidCodesCountKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['code-pools']
            >['codes-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          ['code-pools'](params2)
          ['codes-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoyaltyOfferProgramsPidOffersKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/offers', params, keyArgs] as const
}

export function useGetLoyaltyOfferProgramsPidOffers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidOffersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyOfferProgramsPidOffers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidOffersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyOfferProgramsPidOffersKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/offers', 'POST'] as const
}

export function usePostLoyaltyOfferProgramsPidOffers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyOfferProgramsPidOffersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['offers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .offers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyOfferProgramsPidRewardsAttributeKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/attribute', 'POST'] as const
}

export function usePostLoyaltyOfferProgramsPidRewardsAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyOfferProgramsPidRewardsAttributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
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
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards.attribute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/redeem', 'POST'] as const
}

export function usePostLoyaltyOfferProgramsPidRewardsRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyOfferProgramsPidRewardsRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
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
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards.redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/redeem/{tid}/complete', 'POST'] as const
}

export function usePostLoyaltyOfferProgramsPidRewardsRedeemTidComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
        >['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
          >['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
            >['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
          >['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
          >['complete']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
              >['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']
              >['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards.redeem(params2)
          .complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyOfferProgramsPidRewardsRevokeKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/revoke', 'DELETE'] as const
}

export function useDeleteLoyaltyOfferProgramsPidRewardsRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyOfferProgramsPidRewardsRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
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
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards.revoke.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyOfferProgramsPidRewardsValidateKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/validate', 'POST'] as const
}

export function usePostLoyaltyOfferProgramsPidRewardsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyOfferProgramsPidRewardsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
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
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyOfferProgramsPidRewardsRidKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/offer/programs/{pid}/rewards/{rid}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetLoyaltyOfferProgramsPidRewardsRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidRewardsRidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyOfferProgramsPidRewardsRid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidRewardsRidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .rewards(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoyaltyOfferProgramsPidVouchersKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/vouchers', params, keyArgs] as const
}

export function useGetLoyaltyOfferProgramsPidVouchers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidVouchersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .vouchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyOfferProgramsPidVouchers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyOfferProgramsPidVouchersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.offer
          .programs(params)
          .vouchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyTierProgramsPidContactsCidTiersTidKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/contacts/{cid}/tiers/{tid}', 'POST'] as const
}

export function usePostLoyaltyTierProgramsPidContactsCidTiersTid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyTierProgramsPidContactsCidTiersTidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
          >['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          .contacts(params2)
          .tiers(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyTierProgramsPidTierGroupsKey(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups', params, keyArgs] as const
}

export function useGetLoyaltyTierProgramsPidTierGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTierGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyTierProgramsPidTierGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTierGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoyaltyTierProgramsPidTierGroupsKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups', 'POST'] as const
}

export function usePostLoyaltyTierProgramsPidTierGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyTierProgramsPidTierGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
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
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyTierProgramsPidTierGroupsGidKey(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetLoyaltyTierProgramsPidTierGroupsGid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTierGroupsGidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyTierProgramsPidTierGroupsGid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTierGroupsGidKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoyaltyTierProgramsPidTierGroupsGidKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}', 'PUT'] as const
}

export function usePutLoyaltyTierProgramsPidTierGroupsGid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoyaltyTierProgramsPidTierGroupsGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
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
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyTierProgramsPidTierGroupsGidKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}', 'DELETE'] as const
}

export function useDeleteLoyaltyTierProgramsPidTierGroupsGid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyTierProgramsPidTierGroupsGidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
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
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLoyaltyTierProgramsPidTierGroupsGidTiersKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}/tiers', 'POST'] as const
}

export function usePostLoyaltyTierProgramsPidTierGroupsGidTiers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['tiers']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
            >['tiers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
          >['tiers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
          >['tiers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoyaltyTierProgramsPidTierGroupsGidTiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
            >['tiers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
          >['tiers']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
          >['tiers']['post']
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
              ReturnType<
                ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
              >['tiers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.loyalty.tier.programs>['tier-groups']
              >['tiers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          ['tier-groups'](params2)
          .tiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLoyaltyTierProgramsPidTiersKey(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers', params, keyArgs] as const
}

export function useGetLoyaltyTierProgramsPidTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTiersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier.programs(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoyaltyTierProgramsPidTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLoyaltyTierProgramsPidTiersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loyalty.tier.programs(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLoyaltyTierProgramsPidTiersTidKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers/{tid}', 'PUT'] as const
}

export function usePutLoyaltyTierProgramsPidTiersTid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLoyaltyTierProgramsPidTiersTidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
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
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          .tiers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLoyaltyTierProgramsPidTiersTidKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers/{tid}', 'DELETE'] as const
}

export function useDeleteLoyaltyTierProgramsPidTiersTid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLoyaltyTierProgramsPidTiersTidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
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
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.loyalty.tier
          .programs(params)
          .tiers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletPassesPassIdInstallUrlContactIdKey(
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet',
    '/wallet/passes/{passId}/installUrl/{contactId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWalletPassesPassIdInstallUrlContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletPassesPassIdInstallUrlContactIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet
          .passes(params)
          .installUrl(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletPassesPassIdInstallUrlContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletPassesPassIdInstallUrlContactIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wallet
          .passes(params)
          .installUrl(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletPassesInstallationIdRedeemKey() {
  return ['wallet', '/wallet/passes/{installationId}/redeem', 'POST'] as const
}

export function usePostWalletPassesInstallationIdRedeem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wallet.passes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletPassesInstallationIdRedeemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[0]
        options?: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.wallet
          .passes(params)
          .redeem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationCatalogKey(
  options?: Parameters<typeof client.automation.catalog.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/catalog', keyArgs] as const
}

export function useGetAutomationCatalog<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.catalog.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automation.catalog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationCatalogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.catalog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationCatalog<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.catalog.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automation.catalog.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationCatalogKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.catalog.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationCatalogTypeSchemaKey(
  params: Parameters<typeof client.automation.catalog>[0],
) {
  return ['automation', '/automation/catalog/{type}/schema', params] as const
}

export function useGetAutomationCatalogTypeSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.catalog>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationCatalogTypeSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.catalog(params).schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationCatalogTypeSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.catalog>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationCatalogTypeSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.catalog(params).schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationWorkflowsKey(
  options?: Parameters<typeof client.automation.workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows', keyArgs] as const
}

export function useGetAutomationWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automation.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automation.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.automation.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.automation.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.automation.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.automation.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationWorkflowsKey() {
  return ['automation', '/automation/workflows', 'POST'] as const
}

export function usePostAutomationWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.automation.workflows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automation.workflows.post>[0]
      options?: Parameters<typeof client.automation.workflows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automation.workflows.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automation.workflows.post>[0]
        options?: Parameters<typeof client.automation.workflows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automation.workflows.post>[0]
            options?: Parameters<typeof client.automation.workflows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.workflows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAutomationWorkflowsValidateKey() {
  return ['automation', '/automation/workflows/validate', 'POST'] as const
}

export function usePostAutomationWorkflowsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automation.workflows.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.automation.workflows.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.automation.workflows.validate.post>[0]
      options?: Parameters<typeof client.automation.workflows.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationWorkflowsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.automation.workflows.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.automation.workflows.validate.post>[0]
        options?: Parameters<typeof client.automation.workflows.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.automation.workflows.validate.post>[0]
            options?: Parameters<typeof client.automation.workflows.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.workflows.validate.post(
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

export function getGetAutomationWorkflowsWorkflowIdKey(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows/{workflowId}', params, keyArgs] as const
}

export function useGetAutomationWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsWorkflowIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsWorkflowIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationWorkflowsWorkflowIdKey() {
  return ['automation', '/automation/workflows/{workflowId}', 'PUT'] as const
}

export function usePutAutomationWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automation.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automation.workflows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automation.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.automation.workflows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automation.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automation.workflows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automation.workflows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAutomationWorkflowsWorkflowIdMetricsKey(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows/{workflowId}/metrics', params, keyArgs] as const
}

export function useGetAutomationWorkflowsWorkflowIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsWorkflowIdMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationWorkflowsWorkflowIdMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationWorkflowsWorkflowIdMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation.workflows(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAutomationWorkflowsWorkflowIdStatusKey() {
  return ['automation', '/automation/workflows/{workflowId}/status', 'PUT'] as const
}

export function usePutAutomationWorkflowsWorkflowIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAutomationWorkflowsWorkflowIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.automation
          .workflows(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsKey(options?: Parameters<typeof client.emailCampaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emailCampaigns', '/emailCampaigns', keyArgs] as const
}

export function useGetEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emailCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.emailCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailCampaignsKey() {
  return ['emailCampaigns', '/emailCampaigns', 'POST'] as const
}

export function usePostEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.emailCampaigns.post>[0]
      options?: Parameters<typeof client.emailCampaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.emailCampaigns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.emailCampaigns.post>[0]
        options?: Parameters<typeof client.emailCampaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.emailCampaigns.post>[0]
            options?: Parameters<typeof client.emailCampaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.emailCampaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailCampaignsImagesKey() {
  return ['emailCampaigns', '/emailCampaigns/images', 'POST'] as const
}

export function usePostEmailCampaignsImages<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.images.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.images.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.emailCampaigns.images.post>[0]
      options?: Parameters<typeof client.emailCampaigns.images.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.emailCampaigns.images.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.emailCampaigns.images.post>[0]
        options?: Parameters<typeof client.emailCampaigns.images.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.emailCampaigns.images.post>[0]
            options?: Parameters<typeof client.emailCampaigns.images.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.emailCampaigns.images.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsCampaignIdKey(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', params, keyArgs] as const
}

export function useGetEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEmailCampaignsCampaignIdKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', 'PUT'] as const
}

export function usePutEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.emailCampaigns(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEmailCampaignsCampaignIdKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', 'DELETE'] as const
}

export function useDeleteEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEmailCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.emailCampaigns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsCampaignIdAbTestCampaignResultKey(
  params: Parameters<typeof client.emailCampaigns>[0],
) {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/abTestCampaignResult', params] as const
}

export function useGetEmailCampaignsCampaignIdAbTestCampaignResult<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdAbTestCampaignResultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .emailCampaigns(params)
          .abTestCampaignResult.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaignsCampaignIdAbTestCampaignResult<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdAbTestCampaignResultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .emailCampaigns(params)
          .abTestCampaignResult.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmailCampaignsCampaignIdExportRecipientsKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/exportRecipients', 'POST'] as const
}

export function usePostEmailCampaignsCampaignIdExportRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsCampaignIdExportRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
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
              ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .emailCampaigns(params)
          .exportRecipients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailCampaignsCampaignIdSendNowKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendNow', 'POST'] as const
}

export function usePostEmailCampaignsCampaignIdSendNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsCampaignIdSendNowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .emailCampaigns(params)
          .sendNow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailCampaignsCampaignIdSendReportKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendReport', 'POST'] as const
}

export function usePostEmailCampaignsCampaignIdSendReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsCampaignIdSendReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .emailCampaigns(params)
          .sendReport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailCampaignsCampaignIdSendTestKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendTest', 'POST'] as const
}

export function usePostEmailCampaignsCampaignIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailCampaignsCampaignIdSendTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .emailCampaigns(params)
          .sendTest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEmailCampaignsCampaignIdSharedUrlKey(
  params: Parameters<typeof client.emailCampaigns>[0],
) {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sharedUrl', params] as const
}

export function useGetEmailCampaignsCampaignIdSharedUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdSharedUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns(params).sharedUrl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmailCampaignsCampaignIdSharedUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmailCampaignsCampaignIdSharedUrlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.emailCampaigns(params).sharedUrl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEmailCampaignsCampaignIdStatusKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/status', 'PUT'] as const
}

export function usePutEmailCampaignsCampaignIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEmailCampaignsCampaignIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .emailCampaigns(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsCampaignsKey(options?: Parameters<typeof client.smsCampaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smsCampaigns', '/smsCampaigns', keyArgs] as const
}

export function useGetSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smsCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smsCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smsCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smsCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmsCampaignsKey() {
  return ['smsCampaigns', '/smsCampaigns', 'POST'] as const
}

export function usePostSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smsCampaigns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smsCampaigns.post>[0]
      options?: Parameters<typeof client.smsCampaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.smsCampaigns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smsCampaigns.post>[0]
        options?: Parameters<typeof client.smsCampaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smsCampaigns.post>[0]
            options?: Parameters<typeof client.smsCampaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smsCampaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmsCampaignsCampaignIdKey(params: Parameters<typeof client.smsCampaigns>[0]) {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', params] as const
}

export function useGetSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smsCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmsCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smsCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmsCampaignsCampaignIdKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', 'PUT'] as const
}

export function usePutSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smsCampaigns(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmsCampaignsCampaignIdKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', 'DELETE'] as const
}

export function useDeleteSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmsCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smsCampaigns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsCampaignsCampaignIdExportRecipientsKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/exportRecipients', 'POST'] as const
}

export function usePostSmsCampaignsCampaignIdExportRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsCampaignIdExportRecipientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .smsCampaigns(params)
          .exportRecipients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsCampaignsCampaignIdSendNowKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendNow', 'POST'] as const
}

export function usePostSmsCampaignsCampaignIdSendNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsCampaignIdSendNowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .smsCampaigns(params)
          .sendNow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsCampaignsCampaignIdSendReportKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendReport', 'POST'] as const
}

export function usePostSmsCampaignsCampaignIdSendReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsCampaignIdSendReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .smsCampaigns(params)
          .sendReport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsCampaignsCampaignIdSendTestKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendTest', 'POST'] as const
}

export function usePostSmsCampaignsCampaignIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsCampaignsCampaignIdSendTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .smsCampaigns(params)
          .sendTest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSmsCampaignsCampaignIdStatusKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/status', 'PUT'] as const
}

export function usePutSmsCampaignsCampaignIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmsCampaignsCampaignIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smsCampaigns(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappCampaignsKey(
  options?: Parameters<typeof client.whatsappCampaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsappCampaigns', '/whatsappCampaigns', keyArgs] as const
}

export function useGetWhatsappCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsappCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsappCampaigns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappCampaignsKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns', 'POST'] as const
}

export function usePostWhatsappCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsappCampaigns.post>[0]
      options?: Parameters<typeof client.whatsappCampaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsappCampaigns.post>[0]
        options?: Parameters<typeof client.whatsappCampaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsappCampaigns.post>[0]
            options?: Parameters<typeof client.whatsappCampaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsappCampaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappCampaignsConfigKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/config'] as const
}

export function useGetWhatsappCampaignsConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappCampaignsConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappCampaignsTemplateKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template', 'POST'] as const
}

export function usePostWhatsappCampaignsTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsappCampaigns.template.post>[0]
      options?: Parameters<typeof client.whatsappCampaigns.template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappCampaignsTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsappCampaigns.template.post>[0]
        options?: Parameters<typeof client.whatsappCampaigns.template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsappCampaigns.template.post>[0]
            options?: Parameters<typeof client.whatsappCampaigns.template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsappCampaigns.template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappCampaignsTemplateListKey(
  options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsappCampaigns', '/whatsappCampaigns/template-list', keyArgs] as const
}

export function useGetWhatsappCampaignsTemplateList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsTemplateListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns['template-list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappCampaignsTemplateList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsTemplateListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns['template-list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappCampaignsTemplateApprovalTemplateIdKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template/approval/{templateId}', 'POST'] as const
}

export function usePostWhatsappCampaignsTemplateApprovalTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns.template.approval>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappCampaignsTemplateApprovalTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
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
              ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsappCampaigns.template
          .approval(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappCampaignsCampaignIdKey(
  params: Parameters<typeof client.whatsappCampaigns>[0],
) {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', params] as const
}

export function useGetWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsappCampaigns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWhatsappCampaignsCampaignIdKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', 'PUT'] as const
}

export function usePutWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWhatsappCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsappCampaigns(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWhatsappCampaignsCampaignIdKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', 'DELETE'] as const
}

export function useDeleteWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWhatsappCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsappCampaigns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesKey(options?: Parameters<typeof client.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies', keyArgs] as const
}

export function useGetCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesKey() {
  return ['companies', '/companies', 'POST'] as const
}

export function usePostCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.companies.post>[0]
      options?: Parameters<typeof client.companies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.companies.post>[0]
        options?: Parameters<typeof client.companies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.companies.post>[0]
            options?: Parameters<typeof client.companies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesImportKey() {
  return ['companies', '/companies/import', 'POST'] as const
}

export function usePostCompaniesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.companies.import.post>[0]
      options?: Parameters<typeof client.companies.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.companies.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.companies.import.post>[0]
        options?: Parameters<typeof client.companies.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.companies.import.post>[0]
            options?: Parameters<typeof client.companies.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesLinkUnlinkIdKey() {
  return ['companies', '/companies/link-unlink/{id}', 'PATCH'] as const
}

export function usePatchCompaniesLinkUnlinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.companies)['link-unlink']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesLinkUnlinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies['link-unlink'](params).patch(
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

export function getGetCompaniesIdKey(params: Parameters<typeof client.companies>[0]) {
  return ['companies', '/companies/{id}', params] as const
}

export function useGetCompaniesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCompaniesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCompaniesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompaniesIdKey() {
  return ['companies', '/companies/{id}', 'DELETE'] as const
}

export function useDeleteCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesIdKey() {
  return ['companies', '/companies/{id}', 'PATCH'] as const
}

export function usePatchCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmAttributesKey() {
  return ['crm', '/crm/attributes', 'POST'] as const
}

export function usePostCrmAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.attributes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.attributes.post>[0]
      options?: Parameters<typeof client.crm.attributes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.attributes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.attributes.post>[0]
        options?: Parameters<typeof client.crm.attributes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.attributes.post>[0]
            options?: Parameters<typeof client.crm.attributes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmAttributesIdKey() {
  return ['crm', '/crm/attributes/{id}', 'DELETE'] as const
}

export function useDeleteCrmAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.attributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmAttributesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.attributes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmAttributesIdKey() {
  return ['crm', '/crm/attributes/{id}', 'PATCH'] as const
}

export function usePatchCrmAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.attributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmAttributesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.attributes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmAttributesCompaniesKey() {
  return ['crm', '/crm/attributes/companies'] as const
}

export function useGetCrmAttributesCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.attributes.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAttributesCompaniesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.attributes.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmAttributesCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.attributes.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmAttributesCompaniesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.attributes.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmAttributesDealsKey() {
  return ['crm', '/crm/attributes/deals'] as const
}

export function useGetCrmAttributesDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.attributes.deals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmAttributesDealsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.attributes.deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmAttributesDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.attributes.deals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmAttributesDealsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.attributes.deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmDealsKey(options?: Parameters<typeof client.crm.deals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/deals', keyArgs] as const
}

export function useGetCrmDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.deals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmDealsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.deals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmDealsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.deals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmDealsKey() {
  return ['crm', '/crm/deals', 'POST'] as const
}

export function usePostCrmDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.deals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.deals.post>[0]
      options?: Parameters<typeof client.crm.deals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmDealsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.deals.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.deals.post>[0]
        options?: Parameters<typeof client.crm.deals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.deals.post>[0]
            options?: Parameters<typeof client.crm.deals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.deals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmDealsImportKey() {
  return ['crm', '/crm/deals/import', 'POST'] as const
}

export function usePostCrmDealsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.deals.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.deals.import.post>[0]
      options?: Parameters<typeof client.crm.deals.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmDealsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.deals.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.deals.import.post>[0]
        options?: Parameters<typeof client.crm.deals.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.deals.import.post>[0]
            options?: Parameters<typeof client.crm.deals.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.deals.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmDealsLinkUnlinkIdKey() {
  return ['crm', '/crm/deals/link-unlink/{id}', 'PATCH'] as const
}

export function usePatchCrmDealsLinkUnlinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.deals)['link-unlink']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmDealsLinkUnlinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.deals['link-unlink'](params).patch(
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

export function getGetCrmDealsIdKey(params: Parameters<typeof client.crm.deals>[0]) {
  return ['crm', '/crm/deals/{id}', params] as const
}

export function useGetCrmDealsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmDealsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.deals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmDealsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmDealsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.deals(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmDealsIdKey() {
  return ['crm', '/crm/deals/{id}', 'DELETE'] as const
}

export function useDeleteCrmDealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmDealsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.deals(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmDealsIdKey() {
  return ['crm', '/crm/deals/{id}', 'PATCH'] as const
}

export function usePatchCrmDealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.deals>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.deals>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmDealsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.deals>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.deals>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.deals>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.deals>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.deals(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmFilesKey(options?: Parameters<typeof client.crm.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/files', keyArgs] as const
}

export function useGetCrmFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmFilesKey() {
  return ['crm', '/crm/files', 'POST'] as const
}

export function usePostCrmFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.files.post>[0]
      options?: Parameters<typeof client.crm.files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.files.post>[0]
        options?: Parameters<typeof client.crm.files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.files.post>[0]
            options?: Parameters<typeof client.crm.files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmFilesIdKey(params: Parameters<typeof client.crm.files>[0]) {
  return ['crm', '/crm/files/{id}', params] as const
}

export function useGetCrmFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmFilesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmFilesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmFilesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmFilesIdKey() {
  return ['crm', '/crm/files/{id}', 'DELETE'] as const
}

export function useDeleteCrmFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.files>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmFilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.files>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.files>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.files(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmFilesIdDataKey(params: Parameters<typeof client.crm.files>[0]) {
  return ['crm', '/crm/files/{id}/data', params] as const
}

export function useGetCrmFilesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmFilesIdDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmFilesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmFilesIdDataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.files(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmNotesKey(options?: Parameters<typeof client.crm.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes', keyArgs] as const
}

export function useGetCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmNotesKey() {
  return ['crm', '/crm/notes', 'POST'] as const
}

export function usePostCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.notes.post>[0]
      options?: Parameters<typeof client.crm.notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.notes.post>[0]
        options?: Parameters<typeof client.crm.notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.notes.post>[0]
            options?: Parameters<typeof client.crm.notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmNotesIdKey(params: Parameters<typeof client.crm.notes>[0]) {
  return ['crm', '/crm/notes/{id}', params] as const
}

export function useGetCrmNotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmNotesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmNotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmNotesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmNotesIdKey() {
  return ['crm', '/crm/notes/{id}', 'DELETE'] as const
}

export function useDeleteCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmNotesIdKey() {
  return ['crm', '/crm/notes/{id}', 'PATCH'] as const
}

export function usePatchCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmPipelineDetailsKey() {
  return ['crm', '/crm/pipeline/details'] as const
}

export function useGetCrmPipelineDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.pipeline.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmPipelineDetailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelineDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.pipeline.details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmPipelineDetailsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPipelineDetailsAllKey() {
  return ['crm', '/crm/pipeline/details/all'] as const
}

export function useGetCrmPipelineDetailsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelineDetailsAllKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelineDetailsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelineDetailsAllKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details.all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmPipelineDetailsPipelineIDKey(
  params: Parameters<typeof client.crm.pipeline.details>[0],
) {
  return ['crm', '/crm/pipeline/details/{pipelineID}', params] as const
}

export function useGetCrmPipelineDetailsPipelineID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipeline.details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelineDetailsPipelineIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelineDetailsPipelineID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipeline.details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelineDetailsPipelineIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipeline.details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCrmTasksKey(options?: Parameters<typeof client.crm.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/tasks', keyArgs] as const
}

export function useGetCrmTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmTasksKey() {
  return ['crm', '/crm/tasks', 'POST'] as const
}

export function usePostCrmTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.tasks.post>[0]
      options?: Parameters<typeof client.crm.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.tasks.post>[0]
        options?: Parameters<typeof client.crm.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.tasks.post>[0]
            options?: Parameters<typeof client.crm.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmTasksIdKey(params: Parameters<typeof client.crm.tasks>[0]) {
  return ['crm', '/crm/tasks/{id}', params] as const
}

export function useGetCrmTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmTasksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmTasksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmTasksIdKey() {
  return ['crm', '/crm/tasks/{id}', 'DELETE'] as const
}

export function useDeleteCrmTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmTasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmTasksIdKey() {
  return ['crm', '/crm/tasks/{id}', 'PATCH'] as const
}

export function usePatchCrmTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmTasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.tasks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmTasktypesKey() {
  return ['crm', '/crm/tasktypes'] as const
}

export function useGetCrmTasktypes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.tasktypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmTasktypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmTasktypes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.crm.tasktypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCrmTasktypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.tasktypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWhatsappSendMessageKey() {
  return ['whatsapp', '/whatsapp/sendMessage', 'POST'] as const
}

export function usePostWhatsappSendMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.whatsapp.sendMessage.post>[0]
      options?: Parameters<typeof client.whatsapp.sendMessage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWhatsappSendMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.whatsapp.sendMessage.post>[0]
        options?: Parameters<typeof client.whatsapp.sendMessage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.whatsapp.sendMessage.post>[0]
            options?: Parameters<typeof client.whatsapp.sendMessage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.whatsapp.sendMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWhatsappStatisticsEventsKey(
  options?: Parameters<typeof client.whatsapp.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp', '/whatsapp/statistics/events', keyArgs] as const
}

export function useGetWhatsappStatisticsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWhatsappStatisticsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWhatsappStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.whatsapp.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmtpBlockedContactsKey(
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/blockedContacts', keyArgs] as const
}

export function useGetSmtpBlockedContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpBlockedContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.blockedContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpBlockedContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpBlockedContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.blockedContacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSmtpBlockedContactsEmailKey() {
  return ['smtp', '/smtp/blockedContacts/{email}', 'DELETE'] as const
}

export function useDeleteSmtpBlockedContactsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.blockedContacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmtpBlockedContactsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp
          .blockedContacts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmtpBlockedDomainsKey() {
  return ['smtp', '/smtp/blockedDomains'] as const
}

export function useGetSmtpBlockedDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.blockedDomains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmtpBlockedDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.blockedDomains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpBlockedDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.blockedDomains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSmtpBlockedDomainsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.blockedDomains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmtpBlockedDomainsKey() {
  return ['smtp', '/smtp/blockedDomains', 'POST'] as const
}

export function usePostSmtpBlockedDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smtp.blockedDomains.post>[0]
      options?: Parameters<typeof client.smtp.blockedDomains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpBlockedDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smtp.blockedDomains.post>[0]
        options?: Parameters<typeof client.smtp.blockedDomains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smtp.blockedDomains.post>[0]
            options?: Parameters<typeof client.smtp.blockedDomains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.blockedDomains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmtpBlockedDomainsDomainKey() {
  return ['smtp', '/smtp/blockedDomains/{domain}', 'DELETE'] as const
}

export function useDeleteSmtpBlockedDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.blockedDomains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmtpBlockedDomainsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp
          .blockedDomains(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmtpDeleteHardbouncesKey() {
  return ['smtp', '/smtp/deleteHardbounces', 'POST'] as const
}

export function usePostSmtpDeleteHardbounces<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smtp.deleteHardbounces.post>[0]
      options?: Parameters<typeof client.smtp.deleteHardbounces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpDeleteHardbouncesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smtp.deleteHardbounces.post>[0]
        options?: Parameters<typeof client.smtp.deleteHardbounces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smtp.deleteHardbounces.post>[0]
            options?: Parameters<typeof client.smtp.deleteHardbounces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.deleteHardbounces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmtpEmailKey() {
  return ['smtp', '/smtp/email', 'POST'] as const
}

export function usePostSmtpEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smtp.email.post>[0]
      options?: Parameters<typeof client.smtp.email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.smtp.email.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smtp.email.post>[0]
        options?: Parameters<typeof client.smtp.email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smtp.email.post>[0]
            options?: Parameters<typeof client.smtp.email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmtpEmailIdentifierKey() {
  return ['smtp', '/smtp/email/{identifier}', 'DELETE'] as const
}

export function useDeleteSmtpEmailIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.email>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmtpEmailIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.email(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmtpEmailStatusIdentifierKey(
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emailStatus/{identifier}', params, keyArgs] as const
}

export function useGetSmtpEmailStatusIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailStatusIdentifierKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emailStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpEmailStatusIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailStatusIdentifierKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emailStatus(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmtpEmailsKey(options?: Parameters<typeof client.smtp.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emails', keyArgs] as const
}

export function useGetSmtpEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.emails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmtpEmailsUuidKey(params: Parameters<typeof client.smtp.emails>[0]) {
  return ['smtp', '/smtp/emails/{uuid}', params] as const
}

export function useGetSmtpEmailsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailsUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpEmailsUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpEmailsUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.emails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSmtpLogIdentifierKey() {
  return ['smtp', '/smtp/log/{identifier}', 'DELETE'] as const
}

export function useDeleteSmtpLogIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.log>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmtpLogIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.log(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmtpStatisticsAggregatedReportKey(
  options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/aggregatedReport', keyArgs] as const
}

export function useGetSmtpStatisticsAggregatedReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsAggregatedReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.aggregatedReport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpStatisticsAggregatedReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsAggregatedReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.aggregatedReport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmtpStatisticsEventsKey(
  options?: Parameters<typeof client.smtp.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/events', keyArgs] as const
}

export function useGetSmtpStatisticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpStatisticsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSmtpStatisticsReportsKey(
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/reports', keyArgs] as const
}

export function useGetSmtpStatisticsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpStatisticsReports<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpStatisticsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.statistics.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmtpTemplatePreviewKey() {
  return ['smtp', '/smtp/template/preview', 'POST'] as const
}

export function usePostSmtpTemplatePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.template.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.template.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smtp.template.preview.post>[0]
      options?: Parameters<typeof client.smtp.template.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpTemplatePreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.smtp.template.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smtp.template.preview.post>[0]
        options?: Parameters<typeof client.smtp.template.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smtp.template.preview.post>[0]
            options?: Parameters<typeof client.smtp.template.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.template.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmtpTemplatesKey(options?: Parameters<typeof client.smtp.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/templates', keyArgs] as const
}

export function useGetSmtpTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.smtp.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSmtpTemplatesKey() {
  return ['smtp', '/smtp/templates', 'POST'] as const
}

export function usePostSmtpTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smtp.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smtp.templates.post>[0]
      options?: Parameters<typeof client.smtp.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.smtp.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smtp.templates.post>[0]
        options?: Parameters<typeof client.smtp.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smtp.templates.post>[0]
            options?: Parameters<typeof client.smtp.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSmtpTemplatesTemplateIdKey(
  params: Parameters<typeof client.smtp.templates>[0],
) {
  return ['smtp', '/smtp/templates/{templateId}', params] as const
}

export function useGetSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSmtpTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.smtp.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSmtpTemplatesTemplateIdKey() {
  return ['smtp', '/smtp/templates/{templateId}', 'PUT'] as const
}

export function usePutSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smtp.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSmtpTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smtp.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smtp.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSmtpTemplatesTemplateIdKey() {
  return ['smtp', '/smtp/templates/{templateId}', 'DELETE'] as const
}

export function useDeleteSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSmtpTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp.templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmtpTemplatesTemplateIdSendTestKey() {
  return ['smtp', '/smtp/templates/{templateId}/sendTest', 'POST'] as const
}

export function usePostSmtpTemplatesTemplateIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmtpTemplatesTemplateIdSendTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.smtp
          .templates(params)
          .sendTest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionalSMSSendKey() {
  return ['transactionalSMS', '/transactionalSMS/send', 'POST'] as const
}

export function usePostTransactionalSMSSend<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactionalSMS.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactionalSMS.send.post>[0]
      options?: Parameters<typeof client.transactionalSMS.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionalSMSSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactionalSMS.send.post>[0]
        options?: Parameters<typeof client.transactionalSMS.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactionalSMS.send.post>[0]
            options?: Parameters<typeof client.transactionalSMS.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionalSMS.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransactionalSMSSmsKey() {
  return ['transactionalSMS', '/transactionalSMS/sms', 'POST'] as const
}

export function usePostTransactionalSMSSms<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transactionalSMS.sms.post>[0]
      options?: Parameters<typeof client.transactionalSMS.sms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransactionalSMSSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transactionalSMS.sms.post>[0]
        options?: Parameters<typeof client.transactionalSMS.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transactionalSMS.sms.post>[0]
            options?: Parameters<typeof client.transactionalSMS.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transactionalSMS.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransactionalSMSStatisticsAggregatedReportKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/aggregatedReport', keyArgs] as const
}

export function useGetTransactionalSMSStatisticsAggregatedReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsAggregatedReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.transactionalSMS.statistics.aggregatedReport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionalSMSStatisticsAggregatedReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsAggregatedReportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.transactionalSMS.statistics.aggregatedReport.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionalSMSStatisticsEventsKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/events', keyArgs] as const
}

export function useGetTransactionalSMSStatisticsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionalSMSStatisticsEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.statistics.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionalSMSStatisticsReportsKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/reports', keyArgs] as const
}

export function useGetTransactionalSMSStatisticsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.statistics.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionalSMSStatisticsReports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSStatisticsReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.statistics.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransactionalSMSTemplatesKey(
  options?: Parameters<typeof client.transactionalSMS.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/templates', keyArgs] as const
}

export function useGetTransactionalSMSTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransactionalSMSTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transactionalSMS.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransactionalSMSTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transactionalSMS.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
