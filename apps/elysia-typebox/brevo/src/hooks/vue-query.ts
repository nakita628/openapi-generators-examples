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

export function getPostCorporateGroupMutationKey() {
  return ['corporate', '/corporate/group', 'POST'] as const
}

export function getPostCorporateGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.group.post>[0]
      options?: Parameters<typeof client.corporate.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.group.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.group.post>[0]
            options?: Parameters<typeof client.corporate.group.post>[1]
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
  const mutationDefaults = getPostCorporateGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCorporateGroupUnlinkGroupIdSubAccountsMutationKey() {
  return ['corporate', '/corporate/group/unlink/{groupId}/subAccounts', 'PUT'] as const
}

export function getPutCorporateGroupUnlinkGroupIdSubAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.group.unlink>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateGroupUnlinkGroupIdSubAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.group
        .unlink(toValue(params))
        .subAccounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateGroupUnlinkGroupIdSubAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group.unlink>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.corporate.group.unlink>['subAccounts']['put']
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
  const mutationDefaults = getPutCorporateGroupUnlinkGroupIdSubAccountsMutationOptions<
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

export function getCorporateGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>,
) {
  return ['corporate', '/corporate/group/{id}', toValue(params)] as const
}

export function getCorporateGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>,
  options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporateGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate
        .group(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCorporateGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate
          .group(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCorporateGroupIdMutationKey() {
  return ['corporate', '/corporate/group/{id}', 'PUT'] as const
}

export function getPutCorporateGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.corporate.group>['put']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.group>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.group(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.group>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.corporate.group>['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.group>['put']>[1]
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
  const mutationDefaults = getPutCorporateGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCorporateGroupIdMutationKey() {
  return ['corporate', '/corporate/group/{id}', 'DELETE'] as const
}

export function getDeleteCorporateGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.group(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCorporateGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.group>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.group>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.group>['delete']>[1]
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
  const mutationDefaults = getDeleteCorporateGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCorporateGroupsQueryKey() {
  return ['corporate', '/corporate/groups'] as const
}

export function getCorporateGroupsQueryOptions(
  options?: Parameters<typeof client.corporate.groups.get>[0],
) {
  return {
    queryKey: getCorporateGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateGroups<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getCorporateGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.groups.get({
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

export function getCorporateInvitedUsersQueryKey(
  options?: Parameters<typeof client.corporate.invited.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['corporate', '/corporate/invited/users', keyArgs] as const
}

export function getCorporateInvitedUsersQueryOptions(
  options?: Parameters<typeof client.corporate.invited.users.get>[0],
) {
  return {
    queryKey: getCorporateInvitedUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.invited.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateInvitedUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.invited.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateInvitedUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateInvitedUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.invited.users.get({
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

export function getCorporateIpQueryKey() {
  return ['corporate', '/corporate/ip'] as const
}

export function getCorporateIpQueryOptions(
  options?: Parameters<typeof client.corporate.ip.get>[0],
) {
  return {
    queryKey: getCorporateIpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateIp<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
          ReturnType<typeof getCorporateIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateIpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.ip.get({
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

export function getCorporateMasterAccountQueryKey() {
  return ['corporate', '/corporate/masterAccount'] as const
}

export function getCorporateMasterAccountQueryOptions(
  options?: Parameters<typeof client.corporate.masterAccount.get>[0],
) {
  return {
    queryKey: getCorporateMasterAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.masterAccount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateMasterAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.masterAccount.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateMasterAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.masterAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateMasterAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.masterAccount.get({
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

export function getPostCorporateSsoTokenMutationKey() {
  return ['corporate', '/corporate/ssoToken', 'POST'] as const
}

export function getPostCorporateSsoTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.ssoToken.post>[0]
      options?: Parameters<typeof client.corporate.ssoToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSsoTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.ssoToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateSsoToken<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ssoToken.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.ssoToken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.ssoToken.post>[0]
            options?: Parameters<typeof client.corporate.ssoToken.post>[1]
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
  const mutationDefaults = getPostCorporateSsoTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCorporateSubAccountQueryKey(
  options: Parameters<typeof client.corporate.subAccount.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['corporate', '/corporate/subAccount', keyArgs] as const
}

export function getCorporateSubAccountQueryOptions(
  options: Parameters<typeof client.corporate.subAccount.get>[0],
) {
  return {
    queryKey: getCorporateSubAccountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.subAccount.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateSubAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateSubAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.corporate.subAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateSubAccountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.subAccount.get({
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

export function getPostCorporateSubAccountMutationKey() {
  return ['corporate', '/corporate/subAccount', 'POST'] as const
}

export function getPostCorporateSubAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.subAccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccount.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateSubAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccount.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.post>[1]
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
  const mutationDefaults = getPostCorporateSubAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCorporateSubAccountIpAssociateMutationKey() {
  return ['corporate', '/corporate/subAccount/ip/associate', 'POST'] as const
}

export function getPostCorporateSubAccountIpAssociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccount.ip.associate.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.ip.associate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountIpAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccount.ip.associate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateSubAccountIpAssociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.ip.associate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccount.ip.associate.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.ip.associate.post>[1]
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
  const mutationDefaults = getPostCorporateSubAccountIpAssociateMutationOptions<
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

export function getPutCorporateSubAccountIpDissociateMutationKey() {
  return ['corporate', '/corporate/subAccount/ip/dissociate', 'PUT'] as const
}

export function getPutCorporateSubAccountIpDissociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[0]
      options?: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIpDissociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccount.ip.dissociate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateSubAccountIpDissociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.ip.dissociate.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[0]
            options?: Parameters<typeof client.corporate.subAccount.ip.dissociate.put>[1]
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
  const mutationDefaults = getPutCorporateSubAccountIpDissociateMutationOptions<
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

export function getPostCorporateSubAccountKeyMutationKey() {
  return ['corporate', '/corporate/subAccount/key', 'POST'] as const
}

export function getPostCorporateSubAccountKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccount.key.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccount.key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateSubAccountKey<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.key.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccount.key.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.key.post>[1]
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
  const mutationDefaults = getPostCorporateSubAccountKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCorporateSubAccountSsoTokenMutationKey() {
  return ['corporate', '/corporate/subAccount/ssoToken', 'POST'] as const
}

export function getPostCorporateSubAccountSsoTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccount.ssoToken.post>[0]
      options?: Parameters<typeof client.corporate.subAccount.ssoToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateSubAccountSsoTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccount.ssoToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateSubAccountSsoToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccount.ssoToken.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccount.ssoToken.post>[0]
            options?: Parameters<typeof client.corporate.subAccount.ssoToken.post>[1]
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
  const mutationDefaults = getPostCorporateSubAccountSsoTokenMutationOptions<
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

export function getCorporateSubAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
) {
  return ['corporate', '/corporate/subAccount/{id}', toValue(params)] as const
}

export function getCorporateSubAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
  options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporateSubAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate
        .subAccount(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateSubAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateSubAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCorporateSubAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate
          .subAccount(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCorporateSubAccountIdMutationKey() {
  return ['corporate', '/corporate/subAccount/{id}', 'DELETE'] as const
}

export function getDeleteCorporateSubAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateSubAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate
        .subAccount(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCorporateSubAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.subAccount>['delete']>[1]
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
  const mutationDefaults = getDeleteCorporateSubAccountIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutCorporateSubAccountIdApplicationsToggleMutationKey() {
  return ['corporate', '/corporate/subAccount/{id}/applications/toggle', 'PUT'] as const
}

export function getPutCorporateSubAccountIdApplicationsToggleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIdApplicationsToggleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate
        .subAccount(toValue(params))
        .applications.toggle.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateSubAccountIdApplicationsToggle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.corporate.subAccount>['applications']['toggle']['put']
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
  const mutationDefaults = getPutCorporateSubAccountIdApplicationsToggleMutationOptions<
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

export function getPutCorporateSubAccountIdPlanMutationKey() {
  return ['corporate', '/corporate/subAccount/{id}/plan', 'PUT'] as const
}

export function getPutCorporateSubAccountIdPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountIdPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate
        .subAccount(toValue(params))
        .plan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateSubAccountIdPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.subAccount>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['plan']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.subAccount>['plan']['put']>[1]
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
  const mutationDefaults = getPutCorporateSubAccountIdPlanMutationOptions<TError, TOnMutateResult>(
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

export function getPutCorporateSubAccountsPlanMutationKey() {
  return ['corporate', '/corporate/subAccounts/plan', 'PUT'] as const
}

export function getPutCorporateSubAccountsPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.subAccounts.plan.put>[0]
      options?: Parameters<typeof client.corporate.subAccounts.plan.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateSubAccountsPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.subAccounts.plan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateSubAccountsPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.subAccounts.plan.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.subAccounts.plan.put>[0]
            options?: Parameters<typeof client.corporate.subAccounts.plan.put>[1]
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
  const mutationDefaults = getPutCorporateSubAccountsPlanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCorporateUserInvitationSendMutationKey() {
  return ['corporate', '/corporate/user/invitation/send', 'POST'] as const
}

export function getPostCorporateUserInvitationSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.user.invitation.send.post>[0]
      options?: Parameters<typeof client.corporate.user.invitation.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateUserInvitationSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.user.invitation.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateUserInvitationSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.user.invitation.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.user.invitation.send.post>[0]
            options?: Parameters<typeof client.corporate.user.invitation.send.post>[1]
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
  const mutationDefaults = getPostCorporateUserInvitationSendMutationOptions<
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

export function getPutCorporateUserInvitationActionEmailMutationKey() {
  return ['corporate', '/corporate/user/invitation/{action}/{email}', 'PUT'] as const
}

export function getPutCorporateUserInvitationActionEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user.invitation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.corporate.user.invitation>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateUserInvitationActionEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.user
        .invitation(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateUserInvitationActionEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user.invitation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.corporate.user.invitation>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.corporate.user.invitation>>['put']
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
  const mutationDefaults = getPutCorporateUserInvitationActionEmailMutationOptions<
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

export function getDeleteCorporateUserRevokeEmailMutationKey() {
  return ['corporate', '/corporate/user/revoke/{email}', 'DELETE'] as const
}

export function getDeleteCorporateUserRevokeEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.user.revoke>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCorporateUserRevokeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.user
        .revoke(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCorporateUserRevokeEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user.revoke>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.user.revoke>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.user.revoke>['delete']>[1]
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
  const mutationDefaults = getDeleteCorporateUserRevokeEmailMutationOptions<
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

export function getCorporateUserEmailPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user>[0]>,
) {
  return ['corporate', '/corporate/user/{email}/permissions', toValue(params)] as const
}

export function getCorporateUserEmailPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user>[0]>,
  options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporateUserEmailPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate
        .user(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateUserEmailPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCorporateUserEmailPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate
          .user(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCorporateUserEmailPermissionsMutationKey() {
  return ['corporate', '/corporate/user/{email}/permissions', 'PUT'] as const
}

export function getPutCorporateUserEmailPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.corporate.user>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCorporateUserEmailPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate
        .user(toValue(params))
        .permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCorporateUserEmailPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporate.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['put']>[1]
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
  const mutationDefaults = getPutCorporateUserEmailPermissionsMutationOptions<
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

export function getOrganizationActivitiesQueryKey(
  options?: Parameters<typeof client.organization.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/activities', keyArgs] as const
}

export function getOrganizationActivitiesQueryOptions(
  options?: Parameters<typeof client.organization.activities.get>[0],
) {
  return {
    queryKey: getOrganizationActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organization.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.activities.get({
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

export function getOrganizationInvitedUsersQueryKey() {
  return ['organization', '/organization/invited/users'] as const
}

export function getOrganizationInvitedUsersQueryOptions(
  options?: Parameters<typeof client.organization.invited.users.get>[0],
) {
  return {
    queryKey: getOrganizationInvitedUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.invited.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationInvitedUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.invited.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organization.invited.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationInvitedUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationInvitedUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.invited.users.get({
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

export function getOrganizationRolesQueryKey(
  options?: Parameters<typeof client.organization.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/roles', keyArgs] as const
}

export function getOrganizationRolesQueryOptions(
  options?: Parameters<typeof client.organization.roles.get>[0],
) {
  return {
    queryKey: getOrganizationRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.organization.roles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization.roles.get({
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

export function getPostOrganizationRolesMutationKey() {
  return ['organization', '/organization/roles', 'POST'] as const
}

export function getPostOrganizationRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.roles.post>[0]
      options?: Parameters<typeof client.organization.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.roles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.organization.roles.post>[0]
            options?: Parameters<typeof client.organization.roles.post>[1]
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
  const mutationDefaults = getPostOrganizationRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationRolesRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>,
) {
  return ['organization', '/organization/roles/{roleId}', toValue(params)] as const
}

export function getOrganizationRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationRolesRoleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationRolesRoleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOrganizationRolesRoleIdMutationKey() {
  return ['organization', '/organization/roles/{roleId}', 'PUT'] as const
}

export function getPutOrganizationRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organization.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organization.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.roles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.roles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organization.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organization.roles>['put']>[1]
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
  const mutationDefaults = getPutOrganizationRolesRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrganizationRolesRoleIdMutationKey() {
  return ['organization', '/organization/roles/{roleId}', 'DELETE'] as const
}

export function getDeleteOrganizationRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization.roles>['delete']>[1]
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
  const mutationDefaults = getDeleteOrganizationRolesRoleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutOrganizationUserInvitationRevokeEmailMutationKey() {
  return ['organization', '/organization/user/invitation/revoke/{email}', 'PUT'] as const
}

export function getPutOrganizationUserInvitationRevokeEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization.user.invitation.revoke>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organization.user.invitation.revoke>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organization.user.invitation.revoke>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationUserInvitationRevokeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.user.invitation
        .revoke(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationUserInvitationRevokeEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user.invitation.revoke>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.organization.user.invitation.revoke>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organization.user.invitation.revoke>['put']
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
  const mutationDefaults = getPutOrganizationUserInvitationRevokeEmailMutationOptions<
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

export function getPostOrganizationUserInvitationSendMutationKey() {
  return ['organization', '/organization/user/invitation/send', 'POST'] as const
}

export function getPostOrganizationUserInvitationSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.user.invitation.send.post>[0]
      options?: Parameters<typeof client.organization.user.invitation.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationUserInvitationSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.user.invitation.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationUserInvitationSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.user.invitation.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.organization.user.invitation.send.post>[0]
            options?: Parameters<typeof client.organization.user.invitation.send.post>[1]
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
  const mutationDefaults = getPostOrganizationUserInvitationSendMutationOptions<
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

export function getPutOrganizationUserInvitationActionEmailMutationKey() {
  return ['organization', '/organization/user/invitation/{action}/{email}', 'PUT'] as const
}

export function getPutOrganizationUserInvitationActionEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user.invitation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organization.user.invitation>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationUserInvitationActionEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.user
        .invitation(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationUserInvitationActionEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user.invitation>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organization.user.invitation>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization.user.invitation>>['put']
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
  const mutationDefaults = getPutOrganizationUserInvitationActionEmailMutationOptions<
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

export function getPostOrganizationUserUpdatePermissionsMutationKey() {
  return ['organization', '/organization/user/update/permissions', 'POST'] as const
}

export function getPostOrganizationUserUpdatePermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.user.update.permissions.post>[0]
      options?: Parameters<typeof client.organization.user.update.permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationUserUpdatePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.user.update.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationUserUpdatePermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.organization.user.update.permissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.organization.user.update.permissions.post>[0]
            options?: Parameters<typeof client.organization.user.update.permissions.post>[1]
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
  const mutationDefaults = getPostOrganizationUserUpdatePermissionsMutationOptions<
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

export function getOrganizationUserEmailPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user>[0]>,
) {
  return ['organization', '/organization/user/{email}/permissions', toValue(params)] as const
}

export function getOrganizationUserEmailPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user>[0]>,
  options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationUserEmailPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organization
        .user(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationUserEmailPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationUserEmailPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organization
          .user(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProcessesQueryKey(options?: Parameters<typeof client.processes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['processes', '/processes', keyArgs] as const
}

export function getProcessesQueryOptions(options?: Parameters<typeof client.processes.get>[0]) {
  return {
    queryKey: getProcessesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.processes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProcesses<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
          ReturnType<typeof getProcessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.processes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProcessesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.processes.get({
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

export function getProcessesProcessIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.processes>[0]>,
) {
  return ['processes', '/processes/{processId}', toValue(params)] as const
}

export function getProcessesProcessIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.processes>[0]>,
  options?: Parameters<ReturnType<typeof client.processes>['get']>[0],
) {
  return {
    queryKey: computed(() => getProcessesProcessIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .processes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProcessesProcessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.processes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProcessesProcessIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.processes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProcessesProcessIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .processes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSendersQueryKey(options?: Parameters<typeof client.senders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senders', '/senders', keyArgs] as const
}

export function getSendersQueryOptions(options?: Parameters<typeof client.senders.get>[0]) {
  return {
    queryKey: getSendersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.senders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSenders<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
          ReturnType<typeof getSendersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSendersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.senders.get({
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

export function getPostSendersMutationKey() {
  return ['senders', '/senders', 'POST'] as const
}

export function getPostSendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.post>[0]
      options?: Parameters<typeof client.senders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.senders.post>[0]
            options?: Parameters<typeof client.senders.post>[1]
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
  const mutationDefaults = getPostSendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendersDomainsQueryKey() {
  return ['senders', '/senders/domains'] as const
}

export function getSendersDomainsQueryOptions(
  options?: Parameters<typeof client.senders.domains.get>[0],
) {
  return {
    queryKey: getSendersDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.senders.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSendersDomains<
  TData = Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getSendersDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSendersDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.senders.domains.get({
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

export function getPostSendersDomainsMutationKey() {
  return ['senders', '/senders/domains', 'POST'] as const
}

export function getPostSendersDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.domains.post>[0]
      options?: Parameters<typeof client.senders.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.senders.domains.post>[0]
            options?: Parameters<typeof client.senders.domains.post>[1]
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
  const mutationDefaults = getPostSendersDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendersDomainsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>,
) {
  return ['senders', '/senders/domains/{domainName}', toValue(params)] as const
}

export function getSendersDomainsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getSendersDomainsDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.senders
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSendersDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSendersDomainsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSendersDomainsDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.senders
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSendersDomainsDomainNameMutationKey() {
  return ['senders', '/senders/domains/{domainName}', 'DELETE'] as const
}

export function getDeleteSendersDomainsDomainNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSendersDomainsDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSendersDomainsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.senders.domains>['delete']>[1]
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
  const mutationDefaults = getDeleteSendersDomainsDomainNameMutationOptions<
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

export function getPutSendersDomainsDomainNameAuthenticateMutationKey() {
  return ['senders', '/senders/domains/{domainName}/authenticate', 'PUT'] as const
}

export function getPutSendersDomainsDomainNameAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSendersDomainsDomainNameAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders
        .domains(toValue(params))
        .authenticate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSendersDomainsDomainNameAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders.domains>['authenticate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.senders.domains>['authenticate']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.senders.domains>['authenticate']['put']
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
  const mutationDefaults = getPutSendersDomainsDomainNameAuthenticateMutationOptions<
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

export function getSendersIpsQueryKey() {
  return ['senders', '/senders/ips'] as const
}

export function getSendersIpsQueryOptions(options?: Parameters<typeof client.senders.ips.get>[0]) {
  return {
    queryKey: getSendersIpsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.senders.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSendersIps<
  TData = Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
          ReturnType<typeof getSendersIpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSendersIpsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.senders.ips.get({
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

export function getPutSendersSenderIdMutationKey() {
  return ['senders', '/senders/{senderId}', 'PUT'] as const
}

export function getPutSendersSenderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.senders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSendersSenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.senders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['put']>[1]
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
  const mutationDefaults = getPutSendersSenderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSendersSenderIdMutationKey() {
  return ['senders', '/senders/{senderId}', 'DELETE'] as const
}

export function getDeleteSendersSenderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSendersSenderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.senders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['delete']>[1]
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
  const mutationDefaults = getDeleteSendersSenderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSendersSenderIdIpsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
) {
  return ['senders', '/senders/{senderId}/ips', toValue(params)] as const
}

export function getSendersSenderIdIpsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
  options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0],
) {
  return {
    queryKey: computed(() => getSendersSenderIdIpsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .senders(toValue(params))
        .ips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSendersSenderIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSendersSenderIdIpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSendersSenderIdIpsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .senders(toValue(params))
          .ips.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSendersSenderIdValidateMutationKey() {
  return ['senders', '/senders/{senderId}/validate', 'PUT'] as const
}

export function getPutSendersSenderIdValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.senders>['validate']['put']>[0]
      options?: Parameters<ReturnType<typeof client.senders>['validate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSendersSenderIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders(toValue(params)).validate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSendersSenderIdValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.senders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.senders>['validate']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.senders>['validate']['put']>[0]
            options?: Parameters<ReturnType<typeof client.senders>['validate']['put']>[1]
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
  const mutationDefaults = getPutSendersSenderIdValidateMutationOptions<TError, TOnMutateResult>(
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

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksExportMutationKey() {
  return ['webhooks', '/webhooks/export', 'POST'] as const
}

export function getPostWebhooksExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.export.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.export.post>[0]
      options?: Parameters<typeof client.webhooks.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksExport<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.export.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.export.post>[0]
            options?: Parameters<typeof client.webhooks.export.post>[1]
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
  const mutationDefaults = getPostWebhooksExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{webhookId}', toValue(params)] as const
}

export function getWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'PUT'] as const
}

export function getPutWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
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
  const mutationDefaults = getPutWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getFeedsQueryKey(options?: Parameters<typeof client.feeds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feeds', '/feeds', keyArgs] as const
}

export function getFeedsQueryOptions(options?: Parameters<typeof client.feeds.get>[0]) {
  return {
    queryKey: getFeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
          ReturnType<typeof getFeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feeds.get({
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

export function getPostFeedsMutationKey() {
  return ['feeds', '/feeds', 'POST'] as const
}

export function getPostFeedsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feeds.post>[0]
      options?: Parameters<typeof client.feeds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFeedsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFeeds<
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feeds.post>[0]
            options?: Parameters<typeof client.feeds.post>[1]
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
  const mutationDefaults = getPostFeedsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFeedsUuidQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return ['feeds', '/feeds/{uuid}', toValue(params)] as const
}

export function getFeedsUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: Parameters<ReturnType<typeof client.feeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getFeedsUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .feeds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFeedsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedsUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFeedsUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .feeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutFeedsUuidMutationKey() {
  return ['feeds', '/feeds/{uuid}', 'PUT'] as const
}

export function getPutFeedsUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.feeds>['put']>[0]
      options?: Parameters<ReturnType<typeof client.feeds>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeedsUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.feeds>['put']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['put']>[1]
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
  const mutationDefaults = getPutFeedsUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFeedsUuidMutationKey() {
  return ['feeds', '/feeds/{uuid}', 'DELETE'] as const
}

export function getDeleteFeedsUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFeedsUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feeds(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.feeds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.feeds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.feeds>['delete']>[1]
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
  const mutationDefaults = getDeleteFeedsUuidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostObjectsObjectTypeBatchUpsertMutationKey() {
  return ['objects', '/objects/{object_type}/batch/upsert', 'POST'] as const
}

export function getPostObjectsObjectTypeBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectTypeBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects(toValue(params)).batch.upsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsObjectTypeBatchUpsert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['upsert']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['batch']['upsert']['post']>[1]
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
  const mutationDefaults = getPostObjectsObjectTypeBatchUpsertMutationOptions<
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

export function getObjectsObjectTypeRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/records', toValue(params), keyArgs] as const
}

export function getObjectsObjectTypeRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0],
) {
  return {
    queryKey: computed(() => getObjectsObjectTypeRecordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .objects(toValue(params))
        .records.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useObjectsObjectTypeRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getObjectsObjectTypeRecordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .objects(toValue(params))
          .records.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostObjectsObjectTypeBatchDeleteMutationKey() {
  return ['objects', '/objects/{object_type}/batch/delete', 'POST'] as const
}

export function getPostObjectsObjectTypeBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectTypeBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects(toValue(params)).batch.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostObjectsObjectTypeBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['batch']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['batch']['delete']['post']>[1]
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
  const mutationDefaults = getPostObjectsObjectTypeBatchDeleteMutationOptions<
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

export function getObjectsObjectTypeAssociatedRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/associated-records', toValue(params), keyArgs] as const
}

export function getObjectsObjectTypeAssociatedRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0],
) {
  return {
    queryKey: computed(() => getObjectsObjectTypeAssociatedRecordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .objects(toValue(params))
        ['associated-records'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useObjectsObjectTypeAssociatedRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.objects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getObjectsObjectTypeAssociatedRecordsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .objects(toValue(params))
          ['associated-records'].get({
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

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions(options?: Parameters<typeof client.contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.get({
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

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.post>[0]
      options?: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.post>[0]
            options?: Parameters<typeof client.contacts.post>[1]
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
  const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsAttributesQueryKey() {
  return ['contacts', '/contacts/attributes'] as const
}

export function getContactsAttributesQueryOptions(
  options?: Parameters<typeof client.contacts.attributes.get>[0],
) {
  return {
    queryKey: getContactsAttributesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.attributes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.contacts.attributes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsAttributesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.attributes.get({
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

export function getPutContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'PUT'] as const
}

export function getPutContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .attributes(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['put']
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
  const mutationDefaults = getPutContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getPostContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'POST'] as const
}

export function getPostContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .attributes(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['post']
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
  const mutationDefaults = getPostContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getDeleteContactsAttributesAttributeCategoryAttributeNameMutationKey() {
  return ['contacts', '/contacts/attributes/{attributeCategory}/{attributeName}', 'DELETE'] as const
}

export function getDeleteContactsAttributesAttributeCategoryAttributeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsAttributesAttributeCategoryAttributeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .attributes(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsAttributesAttributeCategoryAttributeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']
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
  const mutationDefaults = getDeleteContactsAttributesAttributeCategoryAttributeNameMutationOptions<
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

export function getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationKey() {
  return [
    'contacts',
    '/contacts/attributes/{attributeType}/{multipleChoiceAttribute}/{multipleChoiceAttributeOption}',
    'DELETE',
  ] as const
}

export function getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .attributes(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts.attributes>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>>['delete']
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
    getDeleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionMutationOptions<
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

export function getPostContactsBatchMutationKey() {
  return ['contacts', '/contacts/batch', 'POST'] as const
}

export function getPostContactsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.batch.post>[0]
      options?: Parameters<typeof client.contacts.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.batch.post>[0]
            options?: Parameters<typeof client.contacts.batch.post>[1]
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
  const mutationDefaults = getPostContactsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactsDoubleOptinConfirmationMutationKey() {
  return ['contacts', '/contacts/doubleOptinConfirmation', 'POST'] as const
}

export function getPostContactsDoubleOptinConfirmationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[0]
      options?: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsDoubleOptinConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.doubleOptinConfirmation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsDoubleOptinConfirmation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.doubleOptinConfirmation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[0]
            options?: Parameters<typeof client.contacts.doubleOptinConfirmation.post>[1]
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
  const mutationDefaults = getPostContactsDoubleOptinConfirmationMutationOptions<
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

export function getPostContactsExportMutationKey() {
  return ['contacts', '/contacts/export', 'POST'] as const
}

export function getPostContactsExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.export.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.export.post>[0]
      options?: Parameters<typeof client.contacts.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsExport<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.export.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.export.post>[0]
            options?: Parameters<typeof client.contacts.export.post>[1]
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
  const mutationDefaults = getPostContactsExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsFoldersQueryKey(
  options?: Parameters<typeof client.contacts.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/folders', keyArgs] as const
}

export function getContactsFoldersQueryOptions(
  options?: Parameters<typeof client.contacts.folders.get>[0],
) {
  return {
    queryKey: getContactsFoldersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsFolders<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsFoldersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.folders.get({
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

export function getPostContactsFoldersMutationKey() {
  return ['contacts', '/contacts/folders', 'POST'] as const
}

export function getPostContactsFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.folders.post>[0]
      options?: Parameters<typeof client.contacts.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.folders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.folders.post>[0]
            options?: Parameters<typeof client.contacts.folders.post>[1]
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
  const mutationDefaults = getPostContactsFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsFoldersFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
) {
  return ['contacts', '/contacts/folders/{folderId}', toValue(params)] as const
}

export function getContactsFoldersFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsFoldersFolderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsFoldersFolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsFoldersFolderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutContactsFoldersFolderIdMutationKey() {
  return ['contacts', '/contacts/folders/{folderId}', 'PUT'] as const
}

export function getPutContactsFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts.folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts.folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.folders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts.folders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.folders>['put']>[1]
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
  const mutationDefaults = getPutContactsFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsFoldersFolderIdMutationKey() {
  return ['contacts', '/contacts/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteContactsFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.folders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.folders>['delete']>[1]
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
  const mutationDefaults = getDeleteContactsFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsFoldersFolderIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/folders/{folderId}/lists', toValue(params), keyArgs] as const
}

export function getContactsFoldersFolderIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsFoldersFolderIdListsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .folders(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsFoldersFolderIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.folders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsFoldersFolderIdListsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .folders(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostContactsImportMutationKey() {
  return ['contacts', '/contacts/import', 'POST'] as const
}

export function getPostContactsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.import.post>[0]
      options?: Parameters<typeof client.contacts.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.import.post>[0]
            options?: Parameters<typeof client.contacts.import.post>[1]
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
  const mutationDefaults = getPostContactsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsListsQueryKey(
  options?: Parameters<typeof client.contacts.lists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists', keyArgs] as const
}

export function getContactsListsQueryOptions(
  options?: Parameters<typeof client.contacts.lists.get>[0],
) {
  return {
    queryKey: getContactsListsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsLists<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsListsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.lists.get({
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

export function getPostContactsListsMutationKey() {
  return ['contacts', '/contacts/lists', 'POST'] as const
}

export function getPostContactsListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.lists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contacts.lists.post>[0]
      options?: Parameters<typeof client.contacts.lists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsLists<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.lists.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contacts.lists.post>[0]
            options?: Parameters<typeof client.contacts.lists.post>[1]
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
  const mutationDefaults = getPostContactsListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsListsListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}', toValue(params), keyArgs] as const
}

export function getContactsListsListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsListsListIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsListsListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsListsListIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutContactsListsListIdMutationKey() {
  return ['contacts', '/contacts/lists/{listId}', 'PUT'] as const
}

export function getPutContactsListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts.lists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts.lists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.lists(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts.lists>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.lists>['put']>[1]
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
  const mutationDefaults = getPutContactsListsListIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactsListsListIdMutationKey() {
  return ['contacts', '/contacts/lists/{listId}', 'DELETE'] as const
}

export function getDeleteContactsListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.lists(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts.lists>['delete']>[1]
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
  const mutationDefaults = getDeleteContactsListsListIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsListsListIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}/contacts', toValue(params), keyArgs] as const
}

export function getContactsListsListIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsListsListIdContactsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts
        .lists(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsListsListIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsListsListIdContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsListsListIdContactsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts
          .lists(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostContactsListsListIdContactsAddMutationKey() {
  return ['contacts', '/contacts/lists/{listId}/contacts/add', 'POST'] as const
}

export function getPostContactsListsListIdContactsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[0]
      options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsListIdContactsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .lists(toValue(params))
        .contacts.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsListsListIdContactsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.contacts.lists>['contacts']['add']['post']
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
  const mutationDefaults = getPostContactsListsListIdContactsAddMutationOptions<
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

export function getPostContactsListsListIdContactsRemoveMutationKey() {
  return ['contacts', '/contacts/lists/{listId}/contacts/remove', 'POST'] as const
}

export function getPostContactsListsListIdContactsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsListsListIdContactsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts
        .lists(toValue(params))
        .contacts.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsListsListIdContactsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.contacts.lists>['contacts']['remove']['post']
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
  const mutationDefaults = getPostContactsListsListIdContactsRemoveMutationOptions<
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

export function getContactsSegmentsQueryKey(
  options?: Parameters<typeof client.contacts.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/segments', keyArgs] as const
}

export function getContactsSegmentsQueryOptions(
  options?: Parameters<typeof client.contacts.segments.get>[0],
) {
  return {
    queryKey: getContactsSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.contacts.segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.contacts.segments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.segments.get({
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

export function getContactsConsentGroupsQueryKey(
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/consent-groups', keyArgs] as const
}

export function getContactsConsentGroupsQueryOptions(
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0],
) {
  return {
    queryKey: getContactsConsentGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts['consent-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsConsentGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsConsentGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsConsentGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts['consent-groups'].get({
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

export function getPostContactsConsentGroupsMutationKey() {
  return ['contacts', '/contacts/consent-groups', 'POST'] as const
}

export function getPostContactsConsentGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contacts)['consent-groups']['post']>[0]
      options?: Parameters<(typeof client.contacts)['consent-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsConsentGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts['consent-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsConsentGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.contacts)['consent-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.contacts)['consent-groups']['post']>[0]
            options?: Parameters<(typeof client.contacts)['consent-groups']['post']>[1]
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
  const mutationDefaults = getPostContactsConsentGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsConsentGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>,
) {
  return ['contacts', '/contacts/consent-groups/{id}', toValue(params)] as const
}

export function getContactsConsentGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>,
  options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsConsentGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts['consent-groups'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContactsConsentGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsConsentGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsConsentGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts['consent-groups'](toValue(params)).get({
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

export function getPutContactsConsentGroupsIdMutationKey() {
  return ['contacts', '/contacts/consent-groups/{id}', 'PUT'] as const
}

export function getPutContactsConsentGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsConsentGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts['consent-groups'](toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['put']>[1]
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
  const mutationDefaults = getPutContactsConsentGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContactsConsentGroupsIdMutationKey() {
  return ['contacts', '/contacts/consent-groups/{id}', 'DELETE'] as const
}

export function getDeleteContactsConsentGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsConsentGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts['consent-groups'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsConsentGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.contacts)['consent-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.contacts)['consent-groups']>['delete']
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
  const mutationDefaults = getDeleteContactsConsentGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getContactsIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}', toValue(params), keyArgs] as const
}

export function getContactsIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdentifierQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdentifierQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutContactsIdentifierMutationKey() {
  return ['contacts', '/contacts/{identifier}', 'PUT'] as const
}

export function getPutContactsIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.contacts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['put']>[1]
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
  const mutationDefaults = getPutContactsIdentifierMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteContactsIdentifierMutationKey() {
  return ['contacts', '/contacts/{identifier}', 'DELETE'] as const
}

export function getDeleteContactsIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactsIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactsIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.contacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.contacts>['delete']>[1]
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
  const mutationDefaults = getDeleteContactsIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getContactsIdentifierCampaignStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}/campaignStats', toValue(params), keyArgs] as const
}

export function getContactsIdentifierCampaignStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdentifierCampaignStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .campaignStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsIdentifierCampaignStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdentifierCampaignStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .campaignStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostConversationsAgentOnlinePingMutationKey() {
  return ['conversations', '/conversations/agentOnlinePing', 'POST'] as const
}

export function getPostConversationsAgentOnlinePingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.agentOnlinePing.post>[0]
      options?: Parameters<typeof client.conversations.agentOnlinePing.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsAgentOnlinePingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.agentOnlinePing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsAgentOnlinePing<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.agentOnlinePing.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.agentOnlinePing.post>[0]
            options?: Parameters<typeof client.conversations.agentOnlinePing.post>[1]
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
  const mutationDefaults = getPostConversationsAgentOnlinePingMutationOptions<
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

export function getPostConversationsMessagesMutationKey() {
  return ['conversations', '/conversations/messages', 'POST'] as const
}

export function getPostConversationsMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.messages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.messages.post>[0]
      options?: Parameters<typeof client.conversations.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.messages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.messages.post>[0]
            options?: Parameters<typeof client.conversations.messages.post>[1]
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
  const mutationDefaults = getPostConversationsMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
) {
  return ['conversations', '/conversations/messages/{id}', toValue(params)] as const
}

export function getConversationsMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsMessagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsMessagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutConversationsMessagesIdMutationKey() {
  return ['conversations', '/conversations/messages/{id}', 'PUT'] as const
}

export function getPutConversationsMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .messages(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.messages>['put']>[1]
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
  const mutationDefaults = getPutConversationsMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversationsMessagesIdMutationKey() {
  return ['conversations', '/conversations/messages/{id}', 'DELETE'] as const
}

export function getDeleteConversationsMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .messages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteConversationsMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostConversationsPushedMessagesMutationKey() {
  return ['conversations', '/conversations/pushedMessages', 'POST'] as const
}

export function getPostConversationsPushedMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.pushedMessages.post>[0]
      options?: Parameters<typeof client.conversations.pushedMessages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsPushedMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.pushedMessages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsPushedMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.pushedMessages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.pushedMessages.post>[0]
            options?: Parameters<typeof client.conversations.pushedMessages.post>[1]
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
  const mutationDefaults = getPostConversationsPushedMessagesMutationOptions<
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

export function getConversationsPushedMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>,
) {
  return ['conversations', '/conversations/pushedMessages/{id}', toValue(params)] as const
}

export function getConversationsPushedMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>,
  options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversationsPushedMessagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversations
        .pushedMessages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useConversationsPushedMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getConversationsPushedMessagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversations
          .pushedMessages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutConversationsPushedMessagesIdMutationKey() {
  return ['conversations', '/conversations/pushedMessages/{id}', 'PUT'] as const
}

export function getPutConversationsPushedMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsPushedMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .pushedMessages(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['put']>[1]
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
  const mutationDefaults = getPutConversationsPushedMessagesIdMutationOptions<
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

export function getDeleteConversationsPushedMessagesIdMutationKey() {
  return ['conversations', '/conversations/pushedMessages/{id}', 'DELETE'] as const
}

export function getDeleteConversationsPushedMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversationsPushedMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations
        .pushedMessages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversationsPushedMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.conversations.pushedMessages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.conversations.pushedMessages>['delete']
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
  const mutationDefaults = getDeleteConversationsPushedMessagesIdMutationOptions<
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

export function getPutConversationsVisitorGroupMutationKey() {
  return ['conversations', '/conversations/visitorGroup', 'PUT'] as const
}

export function getPutConversationsVisitorGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.visitorGroup.put>[0]
      options?: Parameters<typeof client.conversations.visitorGroup.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversationsVisitorGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.visitorGroup.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversationsVisitorGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversations.visitorGroup.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.conversations.visitorGroup.put>[0]
            options?: Parameters<typeof client.conversations.visitorGroup.put>[1]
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
  const mutationDefaults = getPutConversationsVisitorGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesQueryKey(options?: Parameters<typeof client.categories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories', '/categories', keyArgs] as const
}

export function getCategoriesQueryOptions(options?: Parameters<typeof client.categories.get>[0]) {
  return {
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
          ReturnType<typeof getCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.categories.get({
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

export function getPostCategoriesMutationKey() {
  return ['categories', '/categories', 'POST'] as const
}

export function getPostCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.categories.post>[0]
      options?: Parameters<typeof client.categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.categories.post>[0]
            options?: Parameters<typeof client.categories.post>[1]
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
  const mutationDefaults = getPostCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCategoriesBatchMutationKey() {
  return ['categories', '/categories/batch', 'POST'] as const
}

export function getPostCategoriesBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.categories.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.categories.batch.post>[0]
      options?: Parameters<typeof client.categories.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.categories.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategoriesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.categories.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.categories.batch.post>[0]
            options?: Parameters<typeof client.categories.batch.post>[1]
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
  const mutationDefaults = getPostCategoriesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
) {
  return ['categories', '/categories/{id}', toValue(params)] as const
}

export function getCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getCategoriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCategoriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCouponCollectionsQueryKey(
  options?: Parameters<typeof client.couponCollections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['couponCollections', '/couponCollections', keyArgs] as const
}

export function getCouponCollectionsQueryOptions(
  options?: Parameters<typeof client.couponCollections.get>[0],
) {
  return {
    queryKey: getCouponCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.couponCollections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCouponCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.couponCollections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.couponCollections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.couponCollections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.couponCollections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCouponCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.couponCollections.get({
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

export function getPostCouponCollectionsMutationKey() {
  return ['couponCollections', '/couponCollections', 'POST'] as const
}

export function getPostCouponCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.couponCollections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.couponCollections.post>[0]
      options?: Parameters<typeof client.couponCollections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.couponCollections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCouponCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.couponCollections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.couponCollections.post>[0]
            options?: Parameters<typeof client.couponCollections.post>[1]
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
  const mutationDefaults = getPostCouponCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCouponCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.couponCollections>[0]>,
) {
  return ['couponCollections', '/couponCollections/{id}', toValue(params)] as const
}

export function getCouponCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.couponCollections>[0]>,
  options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCouponCollectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .couponCollections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCouponCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.couponCollections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCouponCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCouponCollectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .couponCollections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchCouponCollectionsIdMutationKey() {
  return ['couponCollections', '/couponCollections/{id}', 'PATCH'] as const
}

export function getPatchCouponCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.couponCollections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.couponCollections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.couponCollections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCouponCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.couponCollections(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCouponCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.couponCollections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.couponCollections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.couponCollections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.couponCollections>['patch']>[1]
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
  const mutationDefaults = getPatchCouponCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostCouponsMutationKey() {
  return ['coupons', '/coupons', 'POST'] as const
}

export function getPostCouponsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.coupons.post>[0]
      options?: Parameters<typeof client.coupons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCoupons<
  TError = Exclude<Awaited<ReturnType<typeof client.coupons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.coupons.post>[0]
            options?: Parameters<typeof client.coupons.post>[1]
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
  const mutationDefaults = getPostCouponsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEcommerceActivateMutationKey() {
  return ['ecommerce', '/ecommerce/activate', 'POST'] as const
}

export function getPostEcommerceActivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerce.activate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.ecommerce.activate.post>[0]
      options?: Parameters<typeof client.ecommerce.activate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEcommerceActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerce.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEcommerceActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerce.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.activate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.ecommerce.activate.post>[0]
            options?: Parameters<typeof client.ecommerce.activate.post>[1]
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
  const mutationDefaults = getPostEcommerceActivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEcommerceAttributionMetricsQueryKey(
  options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ecommerce', '/ecommerce/attribution/metrics', keyArgs] as const
}

export function getEcommerceAttributionMetricsQueryOptions(
  options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0],
) {
  return {
    queryKey: getEcommerceAttributionMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.attribution.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceAttributionMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceAttributionMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.attribution.metrics.get({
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

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.metrics>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0]>,
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/metrics/{conversionSource}/{conversionSourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.metrics>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.attribution
        .metrics(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceAttributionMetricsConversionSourceConversionSourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.metrics>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.attribution
          .metrics(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.products>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0]
  >,
) {
  return [
    'ecommerce',
    '/ecommerce/attribution/products/{conversionSource}/{conversionSourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.products>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.attribution
        .products(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceAttributionProductsConversionSourceConversionSourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ecommerce.attribution.products>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.attribution
          .products(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEcommerceConfigDisplayCurrencyQueryKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency'] as const
}

export function getEcommerceConfigDisplayCurrencyQueryOptions(
  options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0],
) {
  return {
    queryKey: getEcommerceConfigDisplayCurrencyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ecommerce.config.displayCurrency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEcommerceConfigDisplayCurrency<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcommerceConfigDisplayCurrencyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ecommerce.config.displayCurrency.get({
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

export function getPostEcommerceConfigDisplayCurrencyMutationKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency', 'POST'] as const
}

export function getPostEcommerceConfigDisplayCurrencyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerce.config.displayCurrency.post>[0]
      options?: Parameters<typeof client.ecommerce.config.displayCurrency.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEcommerceConfigDisplayCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerce.config.displayCurrency.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEcommerceConfigDisplayCurrency<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerce.config.displayCurrency.post>[0]
            options?: Parameters<typeof client.ecommerce.config.displayCurrency.post>[1]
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
  const mutationDefaults = getPostEcommerceConfigDisplayCurrencyMutationOptions<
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

export function getOrdersQueryKey(options?: Parameters<typeof client.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orders', '/orders', keyArgs] as const
}

export function getOrdersQueryOptions(options?: Parameters<typeof client.orders.get>[0]) {
  return {
    queryKey: getOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
          ReturnType<typeof getOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.orders.get({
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

export function getPostOrdersStatusMutationKey() {
  return ['orders', '/orders/status', 'POST'] as const
}

export function getPostOrdersStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.status.post>[0]
      options?: Parameters<typeof client.orders.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orders.status.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orders.status.post>[0]
            options?: Parameters<typeof client.orders.status.post>[1]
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
  const mutationDefaults = getPostOrdersStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersStatusBatchMutationKey() {
  return ['orders', '/orders/status/batch', 'POST'] as const
}

export function getPostOrdersStatusBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.status.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.status.batch.post>[0]
      options?: Parameters<typeof client.orders.status.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersStatusBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.status.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersStatusBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.status.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.orders.status.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.orders.status.batch.post>[0]
            options?: Parameters<typeof client.orders.status.batch.post>[1]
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
  const mutationDefaults = getPostOrdersStatusBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentsRequestsMutationKey() {
  return ['payments', '/payments/requests', 'POST'] as const
}

export function getPostPaymentsRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.requests.post>[0]
      options?: Parameters<typeof client.payments.requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.requests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payments.requests.post>[0]
            options?: Parameters<typeof client.payments.requests.post>[1]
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
  const mutationDefaults = getPostPaymentsRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentsRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.requests>[0]>,
) {
  return ['payments', '/payments/requests/{id}', toValue(params)] as const
}

export function getPaymentsRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.requests>[0]>,
  options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentsRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payments
        .requests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentsRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.requests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentsRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentsRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payments
          .requests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePaymentsRequestsIdMutationKey() {
  return ['payments', '/payments/requests/{id}', 'DELETE'] as const
}

export function getDeletePaymentsRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments.requests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentsRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.requests(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentsRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments.requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.payments.requests>['delete']>[1]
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
  const mutationDefaults = getDeletePaymentsRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions(options?: Parameters<typeof client.products.get>[0]) {
  return {
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
          ReturnType<typeof getProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.products.get({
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

export function getPostProductsMutationKey() {
  return ['products', '/products', 'POST'] as const
}

export function getPostProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.post>[0]
      options?: Parameters<typeof client.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.post>[0]
            options?: Parameters<typeof client.products.post>[1]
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
  const mutationDefaults = getPostProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProductsBatchMutationKey() {
  return ['products', '/products/batch', 'POST'] as const
}

export function getPostProductsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.products.batch.post>[0]
      options?: Parameters<typeof client.products.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.products.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.products.batch.post>[0]
            options?: Parameters<typeof client.products.batch.post>[1]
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
  const mutationDefaults = getPostProductsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
) {
  return ['products', '/products/{id}', toValue(params)] as const
}

export function getProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProductsIdAlertsTypeMutationKey() {
  return ['products', '/products/{id}/alerts/{type}', 'POST'] as const
}

export function getPostProductsIdAlertsTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products>['alerts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductsIdAlertsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .products(toValue(params))
        .alerts(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductsIdAlertsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.products>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.products>['alerts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.products>['alerts']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.products>['alerts']>['post']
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
  const mutationDefaults = getPostProductsIdAlertsTypeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions(options?: Parameters<typeof client.events.get>[0]) {
  return {
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.get({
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

export function getPostEventsMutationKey() {
  return ['events', '/events', 'POST'] as const
}

export function getPostEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.post>[0]
      options?: Parameters<typeof client.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.post>[0]
            options?: Parameters<typeof client.events.post>[1]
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
  const mutationDefaults = getPostEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEventsBatchMutationKey() {
  return ['events', '/events/batch', 'POST'] as const
}

export function getPostEventsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.batch.post>[0]
      options?: Parameters<typeof client.events.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.events.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.batch.post>[0]
            options?: Parameters<typeof client.events.batch.post>[1]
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
  const mutationDefaults = getPostEventsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboundEventsQueryKey(
  options?: Parameters<typeof client.inbound.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbound', '/inbound/events', keyArgs] as const
}

export function getInboundEventsQueryOptions(
  options?: Parameters<typeof client.inbound.events.get>[0],
) {
  return {
    queryKey: getInboundEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inbound.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInboundEvents<
  TData = Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
          ReturnType<typeof getInboundEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInboundEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inbound.events.get({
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

export function getInboundEventsUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.events>[0]>,
) {
  return ['inbound', '/inbound/events/{uuid}', toValue(params)] as const
}

export function getInboundEventsUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.events>[0]>,
  options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboundEventsUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inbound
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboundEventsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboundEventsUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboundEventsUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inbound
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInboundAttachmentsDownloadTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.attachments>[0]>,
) {
  return ['inbound', '/inbound/attachments/{downloadToken}', toValue(params)] as const
}

export function getInboundAttachmentsDownloadTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.attachments>[0]>,
  options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0],
) {
  return {
    queryKey: computed(() => getInboundAttachmentsDownloadTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inbound
        .attachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInboundAttachmentsDownloadToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.inbound.attachments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInboundAttachmentsDownloadTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inbound
          .attachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/active-balance',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['active-balance'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidActiveBalance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['active-balance'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['balance-definitions'].get({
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

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/balance-definitions', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidBalanceDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidBalanceDefinitionsMutationOptions<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['balance-definitions'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}', 'PUT'] as const
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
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

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}',
    'DELETE',
  ] as const
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits',
    'POST',
  ] as const
}

export function getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .limits.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsMutationOptions<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .limits(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
        >['limits']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['balance-definitions'](toValue(params2))
          .limits(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    'PUT',
  ] as const
}

export function getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .limits(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/balance-definitions/{bdid}/limits/{blid}',
    'DELETE',
  ] as const
}

export function getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['balance-definitions'](toValue(params2))
        .limits(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']
      >['limits']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidMutationOptions<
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

export function getLoyaltyBalanceProgramsPidContactBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/contact-balances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidContactBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLoyaltyBalanceProgramsPidContactBalancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['contact-balances'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidContactBalances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidContactBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['contact-balances'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidCreateOrderMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/create-order', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidCreateOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidCreateOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['create-order'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidCreateOrder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['create-order']['post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidCreateOrderMutationOptions<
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

export function getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
    >['balances']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        .subscriptions(toValue(params2))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
        >['balances']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
      >['balances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          .subscriptions(toValue(params2))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationKey() {
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/subscriptions/{cid}/balances',
    'POST',
  ] as const
}

export function getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        .subscriptions(toValue(params2))
        .balances.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidSubscriptionsCidBalancesMutationOptions<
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

export function getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/balance/programs/{pid}/transaction-history',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        ['transaction-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyBalanceProgramsPidTransactionHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.balance
          .programs(toValue(params))
          ['transaction-history'].get({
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

export function getPostLoyaltyBalanceProgramsPidTransactionsMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        .transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyBalanceProgramsPidTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.balance.programs>['transactions']['post']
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions/{tid}/cancel', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        .transactions(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsTidCancelMutationOptions<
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

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationKey() {
  return ['loyalty', '/loyalty/balance/programs/{pid}/transactions/{tid}/complete', 'POST'] as const
}

export function getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.balance
        .programs(toValue(params))
        .transactions(toValue(params2))
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.balance.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyBalanceProgramsPidTransactionsTidCompleteMutationOptions<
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

export function getLoyaltyConfigProgramsQueryKey(
  options?: Parameters<typeof client.loyalty.config.programs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/config/programs', keyArgs] as const
}

export function getLoyaltyConfigProgramsQueryOptions(
  options?: Parameters<typeof client.loyalty.config.programs.get>[0],
) {
  return {
    queryKey: getLoyaltyConfigProgramsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.config.programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyConfigPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loyalty.config.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoyaltyConfigProgramsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.config.programs.get({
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

export function getPostLoyaltyConfigProgramsMutationKey() {
  return ['loyalty', '/loyalty/config/programs', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.loyalty.config.programs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.loyalty.config.programs.post>[0]
      options?: Parameters<typeof client.loyalty.config.programs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config.programs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyConfigPrograms<
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.loyalty.config.programs.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.loyalty.config.programs.post>[0]
            options?: Parameters<typeof client.loyalty.config.programs.post>[1]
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
  const mutationDefaults = getPostLoyaltyConfigProgramsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLoyaltyConfigProgramsPidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
) {
  return ['loyalty', '/loyalty/config/programs/{pid}', toValue(params)] as const
}

export function getLoyaltyConfigProgramsPidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyConfigProgramsPidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyConfigProgramsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLoyaltyConfigProgramsPidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.config
          .programs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'PUT'] as const
}

export function getPutLoyaltyConfigProgramsPidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyConfigProgramsPidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['put']>[1]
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
  const mutationDefaults = getPutLoyaltyConfigProgramsPidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['delete']>[1]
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
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidMutationOptions<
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

export function getPatchLoyaltyConfigProgramsPidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}', 'PATCH'] as const
}

export function getPatchLoyaltyConfigProgramsPidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLoyaltyConfigProgramsPidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLoyaltyConfigProgramsPid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['patch']>[1]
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
  const mutationDefaults = getPatchLoyaltyConfigProgramsPidMutationOptions<TError, TOnMutateResult>(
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

export function getLoyaltyConfigProgramsPidAccountInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/config/programs/{pid}/account-info',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLoyaltyConfigProgramsPidAccountInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyConfigProgramsPidAccountInfoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        ['account-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyConfigProgramsPidAccountInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.loyalty.config.programs>['account-info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyConfigProgramsPidAccountInfoQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.config
          .programs(toValue(params))
          ['account-info'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLoyaltyConfigProgramsPidContactCidMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/contact/{cid}', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidContactCidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.config.programs>['contact']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidContactCidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .contact(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLoyaltyConfigProgramsPidContactCid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.config.programs>['contact']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['contact']>['delete']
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
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidContactCidMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidPublishMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/publish', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyConfigProgramsPidPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['publish']['post']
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
  const mutationDefaults = getPostLoyaltyConfigProgramsPidPublishMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscription-members', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        ['subscription-members'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyConfigProgramsPidSubscriptionMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['post']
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
  const mutationDefaults = getPostLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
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

export function getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscription-members', 'DELETE'] as const
}

export function getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        ['subscription-members'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscription-members']['delete']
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
  const mutationDefaults = getDeleteLoyaltyConfigProgramsPidSubscriptionMembersMutationOptions<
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

export function getPostLoyaltyConfigProgramsPidSubscriptionsMutationKey() {
  return ['loyalty', '/loyalty/config/programs/{pid}/subscriptions', 'POST'] as const
}

export function getPostLoyaltyConfigProgramsPidSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyConfigProgramsPidSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.config
        .programs(toValue(params))
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyConfigProgramsPidSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.config.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.config.programs>['subscriptions']['post']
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
  const mutationDefaults = getPostLoyaltyConfigProgramsPidSubscriptionsMutationOptions<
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

export function getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0]
  >,
) {
  return [
    'loyalty',
    '/loyalty/offer/programs/{pid}/code-pools/{cpid}/codes-count',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>['codes-count']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        ['code-pools'](toValue(params2))
        ['codes-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.loyalty.offer.programs>['code-pools']
        >['codes-count']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.loyalty.offer.programs>['code-pools']
      >['codes-count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.offer
          .programs(toValue(params))
          ['code-pools'](toValue(params2))
          ['codes-count'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidOffersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/offers', toValue(params), keyArgs] as const
}

export function getLoyaltyOfferProgramsPidOffersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyOfferProgramsPidOffersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .offers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyOfferProgramsPidOffers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLoyaltyOfferProgramsPidOffersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.offer
          .programs(toValue(params))
          .offers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoyaltyOfferProgramsPidOffersMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/offers', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidOffersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidOffersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .offers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyOfferProgramsPidOffers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['offers']['post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidOffersMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsAttributeMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/attribute', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards.attribute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['attribute']['post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsAttributeMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsRedeemMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/redeem', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards.redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']['post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsRedeemMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/redeem/{tid}/complete', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards.redeem(toValue(params2))
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsRedeemTidCompleteMutationOptions<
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

export function getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/revoke', 'DELETE'] as const
}

export function getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards.revoke.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLoyaltyOfferProgramsPidRewardsRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['revoke']['delete']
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
  const mutationDefaults = getDeleteLoyaltyOfferProgramsPidRewardsRevokeMutationOptions<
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

export function getPostLoyaltyOfferProgramsPidRewardsValidateMutationKey() {
  return ['loyalty', '/loyalty/offer/programs/{pid}/rewards/validate', 'POST'] as const
}

export function getPostLoyaltyOfferProgramsPidRewardsValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyOfferProgramsPidRewardsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyOfferProgramsPidRewardsValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.offer.programs>['rewards']['validate']['post']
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
  const mutationDefaults = getPostLoyaltyOfferProgramsPidRewardsValidateMutationOptions<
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

export function getLoyaltyOfferProgramsPidRewardsRidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/offer/programs/{pid}/rewards/{rid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLoyaltyOfferProgramsPidRewardsRidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyOfferProgramsPidRewardsRidQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .rewards(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyOfferProgramsPidRewardsRid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyOfferProgramsPidRewardsRidQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.offer
          .programs(toValue(params))
          .rewards(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidVouchersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/vouchers', toValue(params), keyArgs] as const
}

export function getLoyaltyOfferProgramsPidVouchersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyOfferProgramsPidVouchersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.offer
        .programs(toValue(params))
        .vouchers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyOfferProgramsPidVouchers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.offer.programs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLoyaltyOfferProgramsPidVouchersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.offer
          .programs(toValue(params))
          .vouchers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/contacts/{cid}/tiers/{tid}', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['contacts']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        .contacts(toValue(params2))
        .tiers(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['contacts']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyTierProgramsPidContactsCidTiersTidMutationOptions<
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

export function getLoyaltyTierProgramsPidTierGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups', toValue(params), keyArgs] as const
}

export function getLoyaltyTierProgramsPidTierGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyTierProgramsPidTierGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyTierProgramsPidTierGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLoyaltyTierProgramsPidTierGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.tier
          .programs(toValue(params))
          ['tier-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoyaltyTierProgramsPidTierGroupsMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidTierGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidTierGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoyaltyTierProgramsPidTierGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['post']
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
  const mutationDefaults = getPostLoyaltyTierProgramsPidTierGroupsMutationOptions<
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

export function getLoyaltyTierProgramsPidTierGroupsGidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'loyalty',
    '/loyalty/tier/programs/{pid}/tier-groups/{gid}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLoyaltyTierProgramsPidTierGroupsGidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLoyaltyTierProgramsPidTierGroupsGidQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyTierProgramsPidTierGroupsGid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLoyaltyTierProgramsPidTierGroupsGidQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.tier
          .programs(toValue(params))
          ['tier-groups'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLoyaltyTierProgramsPidTierGroupsGidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}', 'PUT'] as const
}

export function getPutLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyTierProgramsPidTierGroupsGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLoyaltyTierProgramsPidTierGroupsGid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['put']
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
  const mutationDefaults = getPutLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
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

export function getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}', 'DELETE'] as const
}

export function getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['delete']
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
  const mutationDefaults = getDeleteLoyaltyTierProgramsPidTierGroupsGidMutationOptions<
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

export function getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups/{gid}/tiers', 'POST'] as const
}

export function getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['tiers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['tiers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['tiers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        ['tier-groups'](toValue(params2))
        .tiers.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
  const mutationDefaults = getPostLoyaltyTierProgramsPidTierGroupsGidTiersMutationOptions<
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

export function getLoyaltyTierProgramsPidTiersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers', toValue(params), keyArgs] as const
}

export function getLoyaltyTierProgramsPidTiersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getLoyaltyTierProgramsPidTiersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLoyaltyTierProgramsPidTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLoyaltyTierProgramsPidTiersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.loyalty.tier
          .programs(toValue(params))
          .tiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLoyaltyTierProgramsPidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers/{tid}', 'PUT'] as const
}

export function getPutLoyaltyTierProgramsPidTiersTidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoyaltyTierProgramsPidTiersTidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        .tiers(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLoyaltyTierProgramsPidTiersTid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['put']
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
  const mutationDefaults = getPutLoyaltyTierProgramsPidTiersTidMutationOptions<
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

export function getDeleteLoyaltyTierProgramsPidTiersTidMutationKey() {
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers/{tid}', 'DELETE'] as const
}

export function getDeleteLoyaltyTierProgramsPidTiersTidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLoyaltyTierProgramsPidTiersTidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loyalty.tier
        .programs(toValue(params))
        .tiers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLoyaltyTierProgramsPidTiersTid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.loyalty.tier.programs>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']>['delete']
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
  const mutationDefaults = getDeleteLoyaltyTierProgramsPidTiersTidMutationOptions<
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

export function getWalletPassesPassIdInstallUrlContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet.passes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wallet',
    '/wallet/passes/{passId}/installUrl/{contactId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWalletPassesPassIdInstallUrlContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet.passes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getWalletPassesPassIdInstallUrlContactIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.wallet
        .passes(toValue(params))
        .installUrl(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWalletPassesPassIdInstallUrlContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet.passes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getWalletPassesPassIdInstallUrlContactIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.wallet
          .passes(toValue(params))
          .installUrl(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWalletPassesInstallationIdRedeemMutationKey() {
  return ['wallet', '/wallet/passes/{installationId}/redeem', 'POST'] as const
}

export function getPostWalletPassesInstallationIdRedeemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.wallet.passes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWalletPassesInstallationIdRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wallet.passes(toValue(params)).redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWalletPassesInstallationIdRedeem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.wallet.passes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.wallet.passes>['redeem']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[0]
            options?: Parameters<ReturnType<typeof client.wallet.passes>['redeem']['post']>[1]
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
  const mutationDefaults = getPostWalletPassesInstallationIdRedeemMutationOptions<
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

export function getAutomationCatalogQueryKey(
  options?: Parameters<typeof client.automation.catalog.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/catalog', keyArgs] as const
}

export function getAutomationCatalogQueryOptions(
  options?: Parameters<typeof client.automation.catalog.get>[0],
) {
  return {
    queryKey: getAutomationCatalogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.catalog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.catalog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automation.catalog.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automation.catalog.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationCatalogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationCatalogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.catalog.get({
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

export function getAutomationCatalogTypeSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.catalog>[0]>,
) {
  return ['automation', '/automation/catalog/{type}/schema', toValue(params)] as const
}

export function getAutomationCatalogTypeSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.catalog>[0]>,
  options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationCatalogTypeSchemaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation
        .catalog(toValue(params))
        .schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationCatalogTypeSchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.catalog>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationCatalogTypeSchemaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation
          .catalog(toValue(params))
          .schema.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAutomationWorkflowsQueryKey(
  options?: Parameters<typeof client.automation.workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows', keyArgs] as const
}

export function getAutomationWorkflowsQueryOptions(
  options?: Parameters<typeof client.automation.workflows.get>[0],
) {
  return {
    queryKey: getAutomationWorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationWorkflows<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.automation.workflows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.automation.workflows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAutomationWorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation.workflows.get({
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

export function getPostAutomationWorkflowsMutationKey() {
  return ['automation', '/automation/workflows', 'POST'] as const
}

export function getPostAutomationWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.automation.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.automation.workflows.post>[0]
      options?: Parameters<typeof client.automation.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automation.workflows.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automation.workflows.post>[0]
            options?: Parameters<typeof client.automation.workflows.post>[1]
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
  const mutationDefaults = getPostAutomationWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAutomationWorkflowsValidateMutationKey() {
  return ['automation', '/automation/workflows/validate', 'POST'] as const
}

export function getPostAutomationWorkflowsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automation.workflows.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.automation.workflows.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.automation.workflows.validate.post>[0]
      options?: Parameters<typeof client.automation.workflows.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationWorkflowsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.workflows.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationWorkflowsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.automation.workflows.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.automation.workflows.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.automation.workflows.validate.post>[0]
            options?: Parameters<typeof client.automation.workflows.validate.post>[1]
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
  const mutationDefaults = getPostAutomationWorkflowsValidateMutationOptions<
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

export function getAutomationWorkflowsWorkflowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows/{workflowId}', toValue(params), keyArgs] as const
}

export function getAutomationWorkflowsWorkflowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationWorkflowsWorkflowIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAutomationWorkflowsWorkflowIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationWorkflowsWorkflowIdMutationKey() {
  return ['automation', '/automation/workflows/{workflowId}', 'PUT'] as const
}

export function getPutAutomationWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automation.workflows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.automation.workflows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.workflows(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automation.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.automation.workflows>['put']>[1]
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
  const mutationDefaults = getPutAutomationWorkflowsWorkflowIdMutationOptions<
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

export function getAutomationWorkflowsWorkflowIdMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/workflows/{workflowId}/metrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAutomationWorkflowsWorkflowIdMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAutomationWorkflowsWorkflowIdMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.automation
        .workflows(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAutomationWorkflowsWorkflowIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAutomationWorkflowsWorkflowIdMetricsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.automation
          .workflows(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAutomationWorkflowsWorkflowIdStatusMutationKey() {
  return ['automation', '/automation/workflows/{workflowId}/status', 'PUT'] as const
}

export function getPutAutomationWorkflowsWorkflowIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationWorkflowsWorkflowIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation
        .workflows(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationWorkflowsWorkflowIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.automation.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.automation.workflows>['status']['put']>[1]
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
  const mutationDefaults = getPutAutomationWorkflowsWorkflowIdStatusMutationOptions<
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

export function getEmailCampaignsQueryKey(
  options?: Parameters<typeof client.emailCampaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emailCampaigns', '/emailCampaigns', keyArgs] as const
}

export function getEmailCampaignsQueryOptions(
  options?: Parameters<typeof client.emailCampaigns.get>[0],
) {
  return {
    queryKey: getEmailCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.emailCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
          ReturnType<typeof getEmailCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emailCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEmailCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.emailCampaigns.get({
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

export function getPostEmailCampaignsMutationKey() {
  return ['emailCampaigns', '/emailCampaigns', 'POST'] as const
}

export function getPostEmailCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emailCampaigns.post>[0]
      options?: Parameters<typeof client.emailCampaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emailCampaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.emailCampaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.emailCampaigns.post>[0]
            options?: Parameters<typeof client.emailCampaigns.post>[1]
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
  const mutationDefaults = getPostEmailCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmailCampaignsImagesMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/images', 'POST'] as const
}

export function getPostEmailCampaignsImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emailCampaigns.images.post>[0]
      options?: Parameters<typeof client.emailCampaigns.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emailCampaigns.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsImages<
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.emailCampaigns.images.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.emailCampaigns.images.post>[0]
            options?: Parameters<typeof client.emailCampaigns.images.post>[1]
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
  const mutationDefaults = getPostEmailCampaignsImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', toValue(params), keyArgs] as const
}

export function getEmailCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailCampaignsCampaignIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailCampaignsCampaignIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emailCampaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEmailCampaignsCampaignIdMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', 'PUT'] as const
}

export function getPutEmailCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emailCampaigns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['put']>[1]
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
  const mutationDefaults = getPutEmailCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEmailCampaignsCampaignIdMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', 'DELETE'] as const
}

export function getDeleteEmailCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emailCampaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['delete']>[1]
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
  const mutationDefaults = getDeleteEmailCampaignsCampaignIdMutationOptions<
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

export function getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
) {
  return [
    'emailCampaigns',
    '/emailCampaigns/{campaignId}/abTestCampaignResult',
    toValue(params),
  ] as const
}

export function getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .abTestCampaignResult.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaignsCampaignIdAbTestCampaignResult<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emailCampaigns(toValue(params))
          .abTestCampaignResult.get({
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

export function getPostEmailCampaignsCampaignIdExportRecipientsMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/exportRecipients', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdExportRecipientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdExportRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .exportRecipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsCampaignIdExportRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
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
  const mutationDefaults = getPostEmailCampaignsCampaignIdExportRecipientsMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendNowMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendNow', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendNowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .sendNow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendNow']['post']>[1]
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
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendNowMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendReportMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendReport', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .sendReport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendReport']['post']>[1]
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
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendReportMutationOptions<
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

export function getPostEmailCampaignsCampaignIdSendTestMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sendTest', 'POST'] as const
}

export function getPostEmailCampaignsCampaignIdSendTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailCampaignsCampaignIdSendTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .sendTest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmailCampaignsCampaignIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['sendTest']['post']>[1]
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
  const mutationDefaults = getPostEmailCampaignsCampaignIdSendTestMutationOptions<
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

export function getEmailCampaignsCampaignIdSharedUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
) {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sharedUrl', toValue(params)] as const
}

export function getEmailCampaignsCampaignIdSharedUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0],
) {
  return {
    queryKey: computed(() => getEmailCampaignsCampaignIdSharedUrlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .emailCampaigns(toValue(params))
        .sharedUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEmailCampaignsCampaignIdSharedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEmailCampaignsCampaignIdSharedUrlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .emailCampaigns(toValue(params))
          .sharedUrl.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEmailCampaignsCampaignIdStatusMutationKey() {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/status', 'PUT'] as const
}

export function getPutEmailCampaignsCampaignIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailCampaignsCampaignIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emailCampaigns(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailCampaignsCampaignIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.emailCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.emailCampaigns>['status']['put']>[1]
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
  const mutationDefaults = getPutEmailCampaignsCampaignIdStatusMutationOptions<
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

export function getSmsCampaignsQueryKey(options?: Parameters<typeof client.smsCampaigns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smsCampaigns', '/smsCampaigns', keyArgs] as const
}

export function getSmsCampaignsQueryOptions(
  options?: Parameters<typeof client.smsCampaigns.get>[0],
) {
  return {
    queryKey: getSmsCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smsCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
          ReturnType<typeof getSmsCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smsCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smsCampaigns.get({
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

export function getPostSmsCampaignsMutationKey() {
  return ['smsCampaigns', '/smsCampaigns', 'POST'] as const
}

export function getPostSmsCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smsCampaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smsCampaigns.post>[0]
      options?: Parameters<typeof client.smsCampaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsCampaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.smsCampaigns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.smsCampaigns.post>[0]
            options?: Parameters<typeof client.smsCampaigns.post>[1]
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
  const mutationDefaults = getPostSmsCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
) {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', toValue(params)] as const
}

export function getSmsCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsCampaignsCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .smsCampaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmsCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsCampaignsCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .smsCampaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSmsCampaignsCampaignIdMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', 'PUT'] as const
}

export function getPutSmsCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsCampaigns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['put']>[1]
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
  const mutationDefaults = getPutSmsCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmsCampaignsCampaignIdMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', 'DELETE'] as const
}

export function getDeleteSmsCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsCampaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['delete']>[1]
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
  const mutationDefaults = getDeleteSmsCampaignsCampaignIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmsCampaignsCampaignIdExportRecipientsMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/exportRecipients', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdExportRecipientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdExportRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .smsCampaigns(toValue(params))
        .exportRecipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsCampaignIdExportRecipients<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.smsCampaigns>['exportRecipients']['post']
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
  const mutationDefaults = getPostSmsCampaignsCampaignIdExportRecipientsMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendNowMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendNow', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendNowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsCampaigns(toValue(params)).sendNow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendNow']['post']>[1]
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
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendNowMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendReportMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendReport', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .smsCampaigns(toValue(params))
        .sendReport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendReport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendReport']['post']>[1]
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
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendReportMutationOptions<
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

export function getPostSmsCampaignsCampaignIdSendTestMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/sendTest', 'POST'] as const
}

export function getPostSmsCampaignsCampaignIdSendTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsCampaignsCampaignIdSendTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .smsCampaigns(toValue(params))
        .sendTest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsCampaignsCampaignIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['sendTest']['post']>[1]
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
  const mutationDefaults = getPostSmsCampaignsCampaignIdSendTestMutationOptions<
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

export function getPutSmsCampaignsCampaignIdStatusMutationKey() {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}/status', 'PUT'] as const
}

export function getPutSmsCampaignsCampaignIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmsCampaignsCampaignIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smsCampaigns(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmsCampaignsCampaignIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smsCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.smsCampaigns>['status']['put']>[1]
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
  const mutationDefaults = getPutSmsCampaignsCampaignIdStatusMutationOptions<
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

export function getWhatsappCampaignsQueryKey(
  options?: Parameters<typeof client.whatsappCampaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsappCampaigns', '/whatsappCampaigns', keyArgs] as const
}

export function getWhatsappCampaignsQueryOptions(
  options?: Parameters<typeof client.whatsappCampaigns.get>[0],
) {
  return {
    queryKey: getWhatsappCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsappCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsappCampaigns.get({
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

export function getPostWhatsappCampaignsMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns', 'POST'] as const
}

export function getPostWhatsappCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsappCampaigns.post>[0]
      options?: Parameters<typeof client.whatsappCampaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsappCampaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsappCampaigns.post>[0]
            options?: Parameters<typeof client.whatsappCampaigns.post>[1]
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
  const mutationDefaults = getPostWhatsappCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappCampaignsConfigQueryKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/config'] as const
}

export function getWhatsappCampaignsConfigQueryOptions(
  options?: Parameters<typeof client.whatsappCampaigns.config.get>[0],
) {
  return {
    queryKey: getWhatsappCampaignsConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsappCampaigns.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappCampaignsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappCampaignsConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsappCampaigns.config.get({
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

export function getPostWhatsappCampaignsTemplateMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template', 'POST'] as const
}

export function getPostWhatsappCampaignsTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.whatsappCampaigns.template.post>[0]
      options?: Parameters<typeof client.whatsappCampaigns.template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsappCampaigns.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappCampaignsTemplate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsappCampaigns.template.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsappCampaigns.template.post>[0]
            options?: Parameters<typeof client.whatsappCampaigns.template.post>[1]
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
  const mutationDefaults = getPostWhatsappCampaignsTemplateMutationOptions<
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

export function getWhatsappCampaignsTemplateListQueryKey(
  options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsappCampaigns', '/whatsappCampaigns/template-list', keyArgs] as const
}

export function getWhatsappCampaignsTemplateListQueryOptions(
  options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0],
) {
  return {
    queryKey: getWhatsappCampaignsTemplateListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsappCampaigns['template-list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappCampaignsTemplateList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappCampaignsTemplateListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsappCampaigns['template-list'].get({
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

export function getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/template/approval/{templateId}', 'POST'] as const
}

export function getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns.template.approval>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>[0]
      options?: Parameters<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsappCampaigns.template
        .approval(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappCampaignsTemplateApprovalTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns.template.approval>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.whatsappCampaigns.template.approval>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.whatsappCampaigns.template.approval>['post']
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
  const mutationDefaults = getPostWhatsappCampaignsTemplateApprovalTemplateIdMutationOptions<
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

export function getWhatsappCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>,
) {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', toValue(params)] as const
}

export function getWhatsappCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>,
  options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0],
) {
  return {
    queryKey: computed(() => getWhatsappCampaignsCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .whatsappCampaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWhatsappCampaignsCampaignIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .whatsappCampaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWhatsappCampaignsCampaignIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', 'PUT'] as const
}

export function getPutWhatsappCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWhatsappCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsappCampaigns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['put']>[1]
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
  const mutationDefaults = getPutWhatsappCampaignsCampaignIdMutationOptions<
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

export function getDeleteWhatsappCampaignsCampaignIdMutationKey() {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', 'DELETE'] as const
}

export function getDeleteWhatsappCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWhatsappCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsappCampaigns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWhatsappCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whatsappCampaigns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['delete']>[1]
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
  const mutationDefaults = getDeleteWhatsappCampaignsCampaignIdMutationOptions<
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

export function getCompaniesQueryKey(options?: Parameters<typeof client.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies', keyArgs] as const
}

export function getCompaniesQueryOptions(options?: Parameters<typeof client.companies.get>[0]) {
  return {
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.companies.get({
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

export function getPostCompaniesMutationKey() {
  return ['companies', '/companies', 'POST'] as const
}

export function getPostCompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.companies.post>[0]
      options?: Parameters<typeof client.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.companies.post>[0]
            options?: Parameters<typeof client.companies.post>[1]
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
  const mutationDefaults = getPostCompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCompaniesImportMutationKey() {
  return ['companies', '/companies/import', 'POST'] as const
}

export function getPostCompaniesImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.companies.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.companies.import.post>[0]
      options?: Parameters<typeof client.companies.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.companies.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.companies.import.post>[0]
            options?: Parameters<typeof client.companies.import.post>[1]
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
  const mutationDefaults = getPostCompaniesImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCompaniesLinkUnlinkIdMutationKey() {
  return ['companies', '/companies/link-unlink/{id}', 'PATCH'] as const
}

export function getPatchCompaniesLinkUnlinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.companies)['link-unlink']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesLinkUnlinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies['link-unlink'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesLinkUnlinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.companies)['link-unlink']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.companies)['link-unlink']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.companies)['link-unlink']>['patch']>[1]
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
  const mutationDefaults = getPatchCompaniesLinkUnlinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getCompaniesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{id}', toValue(params)] as const
}

export function getCompaniesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCompaniesIdMutationKey() {
  return ['companies', '/companies/{id}', 'DELETE'] as const
}

export function getDeleteCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.companies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['delete']>[1]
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
  const mutationDefaults = getDeleteCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCompaniesIdMutationKey() {
  return ['companies', '/companies/{id}', 'PATCH'] as const
}

export function getPatchCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.companies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['patch']>[1]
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
  const mutationDefaults = getPatchCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmAttributesMutationKey() {
  return ['crm', '/crm/attributes', 'POST'] as const
}

export function getPostCrmAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.attributes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.attributes.post>[0]
      options?: Parameters<typeof client.crm.attributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.attributes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.attributes.post>[0]
            options?: Parameters<typeof client.crm.attributes.post>[1]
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
  const mutationDefaults = getPostCrmAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCrmAttributesIdMutationKey() {
  return ['crm', '/crm/attributes/{id}', 'DELETE'] as const
}

export function getDeleteCrmAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.attributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.attributes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.attributes>['delete']>[1]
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
  const mutationDefaults = getDeleteCrmAttributesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmAttributesIdMutationKey() {
  return ['crm', '/crm/attributes/{id}', 'PATCH'] as const
}

export function getPatchCrmAttributesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.attributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmAttributesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.attributes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmAttributesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.attributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.attributes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.attributes>['patch']>[1]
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
  const mutationDefaults = getPatchCrmAttributesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmAttributesCompaniesQueryKey() {
  return ['crm', '/crm/attributes/companies'] as const
}

export function getCrmAttributesCompaniesQueryOptions(
  options?: Parameters<typeof client.crm.attributes.companies.get>[0],
) {
  return {
    queryKey: getCrmAttributesCompaniesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.attributes.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmAttributesCompanies<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmAttributesCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmAttributesCompaniesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.attributes.companies.get({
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

export function getCrmAttributesDealsQueryKey() {
  return ['crm', '/crm/attributes/deals'] as const
}

export function getCrmAttributesDealsQueryOptions(
  options?: Parameters<typeof client.crm.attributes.deals.get>[0],
) {
  return {
    queryKey: getCrmAttributesDealsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.attributes.deals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmAttributesDeals<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmAttributesDealsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmAttributesDealsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.attributes.deals.get({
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

export function getCrmDealsQueryKey(options?: Parameters<typeof client.crm.deals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/deals', keyArgs] as const
}

export function getCrmDealsQueryOptions(options?: Parameters<typeof client.crm.deals.get>[0]) {
  return {
    queryKey: getCrmDealsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.deals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmDeals<
  TData = Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmDealsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmDealsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.deals.get({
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

export function getPostCrmDealsMutationKey() {
  return ['crm', '/crm/deals', 'POST'] as const
}

export function getPostCrmDealsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.deals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.deals.post>[0]
      options?: Parameters<typeof client.crm.deals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmDealsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.deals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmDeals<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.deals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.deals.post>[0]
            options?: Parameters<typeof client.crm.deals.post>[1]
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
  const mutationDefaults = getPostCrmDealsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCrmDealsImportMutationKey() {
  return ['crm', '/crm/deals/import', 'POST'] as const
}

export function getPostCrmDealsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.deals.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.deals.import.post>[0]
      options?: Parameters<typeof client.crm.deals.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmDealsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.deals.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmDealsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.deals.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.crm.deals.import.post>[0]
            options?: Parameters<typeof client.crm.deals.import.post>[1]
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
  const mutationDefaults = getPostCrmDealsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmDealsLinkUnlinkIdMutationKey() {
  return ['crm', '/crm/deals/link-unlink/{id}', 'PATCH'] as const
}

export function getPatchCrmDealsLinkUnlinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.deals)['link-unlink']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmDealsLinkUnlinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.deals['link-unlink'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmDealsLinkUnlinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.deals)['link-unlink']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.crm.deals)['link-unlink']>['patch']>[1]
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
  const mutationDefaults = getPatchCrmDealsLinkUnlinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmDealsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>,
) {
  return ['crm', '/crm/deals/{id}', toValue(params)] as const
}

export function getCrmDealsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmDealsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .deals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmDealsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmDealsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmDealsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .deals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmDealsIdMutationKey() {
  return ['crm', '/crm/deals/{id}', 'DELETE'] as const
}

export function getDeleteCrmDealsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmDealsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.deals(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmDealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.deals>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.deals>['delete']>[1]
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
  const mutationDefaults = getDeleteCrmDealsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmDealsIdMutationKey() {
  return ['crm', '/crm/deals/{id}', 'PATCH'] as const
}

export function getPatchCrmDealsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.deals>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.crm.deals>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmDealsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.deals(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmDealsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.deals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.deals>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.crm.deals>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.deals>['patch']>[1]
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
  const mutationDefaults = getPatchCrmDealsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmFilesQueryKey(options?: Parameters<typeof client.crm.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/files', keyArgs] as const
}

export function getCrmFilesQueryOptions(options?: Parameters<typeof client.crm.files.get>[0]) {
  return {
    queryKey: getCrmFilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmFiles<
  TData = Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmFilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.files.get({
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

export function getPostCrmFilesMutationKey() {
  return ['crm', '/crm/files', 'POST'] as const
}

export function getPostCrmFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.files.post>[0]
      options?: Parameters<typeof client.crm.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.files.post>[0]
            options?: Parameters<typeof client.crm.files.post>[1]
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
  const mutationDefaults = getPostCrmFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmFilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
) {
  return ['crm', '/crm/files/{id}', toValue(params)] as const
}

export function getCrmFilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmFilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmFilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmFilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmFilesIdMutationKey() {
  return ['crm', '/crm/files/{id}', 'DELETE'] as const
}

export function getDeleteCrmFilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crm.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmFilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.files(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmFilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crm.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.files>['delete']>[1]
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
  const mutationDefaults = getDeleteCrmFilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmFilesIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
) {
  return ['crm', '/crm/files/{id}/data', toValue(params)] as const
}

export function getCrmFilesIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmFilesIdDataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .files(toValue(params))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmFilesIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmFilesIdDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmFilesIdDataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .files(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmNotesQueryKey(options?: Parameters<typeof client.crm.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes', keyArgs] as const
}

export function getCrmNotesQueryOptions(options?: Parameters<typeof client.crm.notes.get>[0]) {
  return {
    queryKey: getCrmNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.notes.get({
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

export function getPostCrmNotesMutationKey() {
  return ['crm', '/crm/notes', 'POST'] as const
}

export function getPostCrmNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.notes.post>[0]
      options?: Parameters<typeof client.crm.notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.notes.post>[0]
            options?: Parameters<typeof client.crm.notes.post>[1]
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
  const mutationDefaults = getPostCrmNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmNotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
) {
  return ['crm', '/crm/notes/{id}', toValue(params)] as const
}

export function getCrmNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmNotesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmNotesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/{id}', 'DELETE'] as const
}

export function getDeleteCrmNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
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
  const mutationDefaults = getDeleteCrmNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/{id}', 'PATCH'] as const
}

export function getPatchCrmNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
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
  const mutationDefaults = getPatchCrmNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmPipelineDetailsQueryKey() {
  return ['crm', '/crm/pipeline/details'] as const
}

export function getCrmPipelineDetailsQueryOptions(
  options?: Parameters<typeof client.crm.pipeline.details.get>[0],
) {
  return {
    queryKey: getCrmPipelineDetailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipeline.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelineDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelineDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmPipelineDetailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipeline.details.get({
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

export function getCrmPipelineDetailsAllQueryKey() {
  return ['crm', '/crm/pipeline/details/all'] as const
}

export function getCrmPipelineDetailsAllQueryOptions(
  options?: Parameters<typeof client.crm.pipeline.details.all.get>[0],
) {
  return {
    queryKey: getCrmPipelineDetailsAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipeline.details.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelineDetailsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmPipelineDetailsAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipeline.details.all.get({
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

export function getCrmPipelineDetailsPipelineIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipeline.details>[0]>,
) {
  return ['crm', '/crm/pipeline/details/{pipelineID}', toValue(params)] as const
}

export function getCrmPipelineDetailsPipelineIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipeline.details>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmPipelineDetailsPipelineIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipeline
        .details(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelineDetailsPipelineID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipeline.details>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmPipelineDetailsPipelineIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipeline
          .details(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmTasksQueryKey(options?: Parameters<typeof client.crm.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/tasks', keyArgs] as const
}

export function getCrmTasksQueryOptions(options?: Parameters<typeof client.crm.tasks.get>[0]) {
  return {
    queryKey: getCrmTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmTasks<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.tasks.get({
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

export function getPostCrmTasksMutationKey() {
  return ['crm', '/crm/tasks', 'POST'] as const
}

export function getPostCrmTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.tasks.post>[0]
      options?: Parameters<typeof client.crm.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.tasks.post>[0]
            options?: Parameters<typeof client.crm.tasks.post>[1]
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
  const mutationDefaults = getPostCrmTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmTasksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>,
) {
  return ['crm', '/crm/tasks/{id}', toValue(params)] as const
}

export function getCrmTasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmTasksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmTasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmTasksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmTasksIdMutationKey() {
  return ['crm', '/crm/tasks/{id}', 'DELETE'] as const
}

export function getDeleteCrmTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.crm.tasks>['delete']>[1]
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
  const mutationDefaults = getDeleteCrmTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmTasksIdMutationKey() {
  return ['crm', '/crm/tasks/{id}', 'PATCH'] as const
}

export function getPatchCrmTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.tasks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.crm.tasks>['patch']>[1]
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
  const mutationDefaults = getPatchCrmTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmTasktypesQueryKey() {
  return ['crm', '/crm/tasktypes'] as const
}

export function getCrmTasktypesQueryOptions(
  options?: Parameters<typeof client.crm.tasktypes.get>[0],
) {
  return {
    queryKey: getCrmTasktypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.tasktypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmTasktypes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmTasktypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasktypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmTasktypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.tasktypes.get({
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

export function getPostWhatsappSendMessageMutationKey() {
  return ['whatsapp', '/whatsapp/sendMessage', 'POST'] as const
}

export function getPostWhatsappSendMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp.sendMessage.post>[0]
      options?: Parameters<typeof client.whatsapp.sendMessage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappSendMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp.sendMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhatsappSendMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp.sendMessage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp.sendMessage.post>[0]
            options?: Parameters<typeof client.whatsapp.sendMessage.post>[1]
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
  const mutationDefaults = getPostWhatsappSendMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhatsappStatisticsEventsQueryKey(
  options?: Parameters<typeof client.whatsapp.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['whatsapp', '/whatsapp/statistics/events', keyArgs] as const
}

export function getWhatsappStatisticsEventsQueryOptions(
  options?: Parameters<typeof client.whatsapp.statistics.events.get>[0],
) {
  return {
    queryKey: getWhatsappStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.whatsapp.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWhatsappStatisticsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWhatsappStatisticsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.whatsapp.statistics.events.get({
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

export function getSmtpBlockedContactsQueryKey(
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/blockedContacts', keyArgs] as const
}

export function getSmtpBlockedContactsQueryOptions(
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0],
) {
  return {
    queryKey: getSmtpBlockedContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.blockedContacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpBlockedContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpBlockedContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedContacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpBlockedContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.blockedContacts.get({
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

export function getDeleteSmtpBlockedContactsEmailMutationKey() {
  return ['smtp', '/smtp/blockedContacts/{email}', 'DELETE'] as const
}

export function getDeleteSmtpBlockedContactsEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.blockedContacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpBlockedContactsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp
        .blockedContacts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmtpBlockedContactsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.blockedContacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.blockedContacts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.blockedContacts>['delete']>[1]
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
  const mutationDefaults = getDeleteSmtpBlockedContactsEmailMutationOptions<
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

export function getSmtpBlockedDomainsQueryKey() {
  return ['smtp', '/smtp/blockedDomains'] as const
}

export function getSmtpBlockedDomainsQueryOptions(
  options?: Parameters<typeof client.smtp.blockedDomains.get>[0],
) {
  return {
    queryKey: getSmtpBlockedDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.blockedDomains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpBlockedDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpBlockedDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedDomains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpBlockedDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.blockedDomains.get({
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

export function getPostSmtpBlockedDomainsMutationKey() {
  return ['smtp', '/smtp/blockedDomains', 'POST'] as const
}

export function getPostSmtpBlockedDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smtp.blockedDomains.post>[0]
      options?: Parameters<typeof client.smtp.blockedDomains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpBlockedDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.blockedDomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpBlockedDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.blockedDomains.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.smtp.blockedDomains.post>[0]
            options?: Parameters<typeof client.smtp.blockedDomains.post>[1]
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
  const mutationDefaults = getPostSmtpBlockedDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSmtpBlockedDomainsDomainMutationKey() {
  return ['smtp', '/smtp/blockedDomains/{domain}', 'DELETE'] as const
}

export function getDeleteSmtpBlockedDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.blockedDomains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpBlockedDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp
        .blockedDomains(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmtpBlockedDomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.blockedDomains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.blockedDomains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.blockedDomains>['delete']>[1]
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
  const mutationDefaults = getDeleteSmtpBlockedDomainsDomainMutationOptions<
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

export function getPostSmtpDeleteHardbouncesMutationKey() {
  return ['smtp', '/smtp/deleteHardbounces', 'POST'] as const
}

export function getPostSmtpDeleteHardbouncesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.smtp.deleteHardbounces.post>[0]
      options?: Parameters<typeof client.smtp.deleteHardbounces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpDeleteHardbouncesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.deleteHardbounces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpDeleteHardbounces<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.deleteHardbounces.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.smtp.deleteHardbounces.post>[0]
            options?: Parameters<typeof client.smtp.deleteHardbounces.post>[1]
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
  const mutationDefaults = getPostSmtpDeleteHardbouncesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSmtpEmailMutationKey() {
  return ['smtp', '/smtp/email', 'POST'] as const
}

export function getPostSmtpEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smtp.email.post>[0]
      options?: Parameters<typeof client.smtp.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.smtp.email.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.smtp.email.post>[0]
            options?: Parameters<typeof client.smtp.email.post>[1]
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
  const mutationDefaults = getPostSmtpEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSmtpEmailIdentifierMutationKey() {
  return ['smtp', '/smtp/email/{identifier}', 'DELETE'] as const
}

export function getDeleteSmtpEmailIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.email>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpEmailIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.email(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmtpEmailIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.email>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.email>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.email>['delete']>[1]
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
  const mutationDefaults = getDeleteSmtpEmailIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getSmtpEmailStatusIdentifierQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emailStatus>[0]>,
  options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emailStatus/{identifier}', toValue(params), keyArgs] as const
}

export function getSmtpEmailStatusIdentifierQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emailStatus>[0]>,
  options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmtpEmailStatusIdentifierQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp
        .emailStatus(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpEmailStatusIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emailStatus>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmtpEmailStatusIdentifierQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp
          .emailStatus(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSmtpEmailsQueryKey(options?: Parameters<typeof client.smtp.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emails', keyArgs] as const
}

export function getSmtpEmailsQueryOptions(options?: Parameters<typeof client.smtp.emails.get>[0]) {
  return {
    queryKey: getSmtpEmailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpEmails<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
          ReturnType<typeof getSmtpEmailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpEmailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.emails.get({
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

export function getSmtpEmailsUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emails>[0]>,
) {
  return ['smtp', '/smtp/emails/{uuid}', toValue(params)] as const
}

export function getSmtpEmailsUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emails>[0]>,
  options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmtpEmailsUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp
        .emails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpEmailsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.emails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpEmailsUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmtpEmailsUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp
          .emails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSmtpLogIdentifierMutationKey() {
  return ['smtp', '/smtp/log/{identifier}', 'DELETE'] as const
}

export function getDeleteSmtpLogIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.log>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpLogIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.log(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmtpLogIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.log>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.log>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.log>['delete']>[1]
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
  const mutationDefaults = getDeleteSmtpLogIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getSmtpStatisticsAggregatedReportQueryKey(
  options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/aggregatedReport', keyArgs] as const
}

export function getSmtpStatisticsAggregatedReportQueryOptions(
  options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0],
) {
  return {
    queryKey: getSmtpStatisticsAggregatedReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.statistics.aggregatedReport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpStatisticsAggregatedReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpStatisticsAggregatedReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.statistics.aggregatedReport.get({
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

export function getSmtpStatisticsEventsQueryKey(
  options?: Parameters<typeof client.smtp.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/events', keyArgs] as const
}

export function getSmtpStatisticsEventsQueryOptions(
  options?: Parameters<typeof client.smtp.statistics.events.get>[0],
) {
  return {
    queryKey: getSmtpStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpStatisticsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpStatisticsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpStatisticsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.statistics.events.get({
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

export function getSmtpStatisticsReportsQueryKey(
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/reports', keyArgs] as const
}

export function getSmtpStatisticsReportsQueryOptions(
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0],
) {
  return {
    queryKey: getSmtpStatisticsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.statistics.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpStatisticsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpStatisticsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpStatisticsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.statistics.reports.get({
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

export function getPostSmtpTemplatePreviewMutationKey() {
  return ['smtp', '/smtp/template/preview', 'POST'] as const
}

export function getPostSmtpTemplatePreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.template.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.template.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smtp.template.preview.post>[0]
      options?: Parameters<typeof client.smtp.template.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.template.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpTemplatePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.template.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.smtp.template.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.smtp.template.preview.post>[0]
            options?: Parameters<typeof client.smtp.template.preview.post>[1]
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
  const mutationDefaults = getPostSmtpTemplatePreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmtpTemplatesQueryKey(
  options?: Parameters<typeof client.smtp.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/templates', keyArgs] as const
}

export function getSmtpTemplatesQueryOptions(
  options?: Parameters<typeof client.smtp.templates.get>[0],
) {
  return {
    queryKey: getSmtpTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getSmtpTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmtpTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp.templates.get({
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

export function getPostSmtpTemplatesMutationKey() {
  return ['smtp', '/smtp/templates', 'POST'] as const
}

export function getPostSmtpTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.smtp.templates.post>[0]
      options?: Parameters<typeof client.smtp.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.smtp.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.smtp.templates.post>[0]
            options?: Parameters<typeof client.smtp.templates.post>[1]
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
  const mutationDefaults = getPostSmtpTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmtpTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
) {
  return ['smtp', '/smtp/templates/{templateId}', toValue(params)] as const
}

export function getSmtpTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmtpTemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.smtp
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmtpTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmtpTemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.smtp
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSmtpTemplatesTemplateIdMutationKey() {
  return ['smtp', '/smtp/templates/{templateId}', 'PUT'] as const
}

export function getPutSmtpTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smtp.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSmtpTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smtp.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['put']>[1]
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
  const mutationDefaults = getPutSmtpTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSmtpTemplatesTemplateIdMutationKey() {
  return ['smtp', '/smtp/templates/{templateId}', 'DELETE'] as const
}

export function getDeleteSmtpTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmtpTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmtpTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['delete']>[1]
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
  const mutationDefaults = getDeleteSmtpTemplatesTemplateIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSmtpTemplatesTemplateIdSendTestMutationKey() {
  return ['smtp', '/smtp/templates/{templateId}/sendTest', 'POST'] as const
}

export function getPostSmtpTemplatesTemplateIdSendTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmtpTemplatesTemplateIdSendTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.smtp
        .templates(toValue(params))
        .sendTest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmtpTemplatesTemplateIdSendTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.smtp.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['sendTest']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.smtp.templates>['sendTest']['post']>[1]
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
  const mutationDefaults = getPostSmtpTemplatesTemplateIdSendTestMutationOptions<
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

export function getPostTransactionalSMSSendMutationKey() {
  return ['transactionalSMS', '/transactionalSMS/send', 'POST'] as const
}

export function getPostTransactionalSMSSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactionalSMS.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactionalSMS.send.post>[0]
      options?: Parameters<typeof client.transactionalSMS.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionalSMSSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionalSMS.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionalSMSSend<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactionalSMS.send.post>[0]
            options?: Parameters<typeof client.transactionalSMS.send.post>[1]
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
  const mutationDefaults = getPostTransactionalSMSSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTransactionalSMSSmsMutationKey() {
  return ['transactionalSMS', '/transactionalSMS/sms', 'POST'] as const
}

export function getPostTransactionalSMSSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transactionalSMS.sms.post>[0]
      options?: Parameters<typeof client.transactionalSMS.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionalSMSSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transactionalSMS.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTransactionalSMSSms<
  TError = Exclude<Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.sms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.transactionalSMS.sms.post>[0]
            options?: Parameters<typeof client.transactionalSMS.sms.post>[1]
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
  const mutationDefaults = getPostTransactionalSMSSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransactionalSMSStatisticsAggregatedReportQueryKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/aggregatedReport', keyArgs] as const
}

export function getTransactionalSMSStatisticsAggregatedReportQueryOptions(
  options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0],
) {
  return {
    queryKey: getTransactionalSMSStatisticsAggregatedReportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactionalSMS.statistics.aggregatedReport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionalSMSStatisticsAggregatedReport<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionalSMSStatisticsAggregatedReportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactionalSMS.statistics.aggregatedReport.get({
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

export function getTransactionalSMSStatisticsEventsQueryKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/events', keyArgs] as const
}

export function getTransactionalSMSStatisticsEventsQueryOptions(
  options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0],
) {
  return {
    queryKey: getTransactionalSMSStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactionalSMS.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionalSMSStatisticsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionalSMSStatisticsEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactionalSMS.statistics.events.get({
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

export function getTransactionalSMSStatisticsReportsQueryKey(
  options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/statistics/reports', keyArgs] as const
}

export function getTransactionalSMSStatisticsReportsQueryOptions(
  options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0],
) {
  return {
    queryKey: getTransactionalSMSStatisticsReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactionalSMS.statistics.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionalSMSStatisticsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionalSMSStatisticsReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactionalSMS.statistics.reports.get({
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

export function getTransactionalSMSTemplatesQueryKey(
  options?: Parameters<typeof client.transactionalSMS.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transactionalSMS', '/transactionalSMS/templates', keyArgs] as const
}

export function getTransactionalSMSTemplatesQueryOptions(
  options?: Parameters<typeof client.transactionalSMS.templates.get>[0],
) {
  return {
    queryKey: getTransactionalSMSTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transactionalSMS.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransactionalSMSTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransactionalSMSTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transactionalSMS.templates.get({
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
