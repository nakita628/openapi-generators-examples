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

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.group.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.corporate.group.post>[0]
          options?: Parameters<typeof client.corporate.group.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.corporate.group.unlink>[0]) {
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
        .unlink(params)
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
  params: Parameters<typeof client.corporate.group.unlink>[0],
  options?: {
    mutation?: Omit<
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

export function getCorporateGroupIdQueryKey(params: Parameters<typeof client.corporate.group>[0]) {
  return ['corporate', '/corporate/group/{id}', params] as const
}

export function getCorporateGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateGroupIdQueryKey>
  >({
    queryKey: getCorporateGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate
        .group(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.corporate.group>[0]) {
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
      const { data, error } = await client.corporate.group(params).put(body, options)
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
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.corporate.group>[0]) {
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
      const { data, error } = await client.corporate.group(params).delete(body, options)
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
  params: Parameters<typeof client.corporate.group>[0],
  options?: {
    mutation?: Omit<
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

export function getCorporateGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateGroupsQueryKey>
  >({
    queryKey: getCorporateGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporateGroups<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateGroups<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateInvitedUsersQueryKey(
  options?: Parameters<typeof client.corporate.invited.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['corporate', '/corporate/invited/users', keyArgs] as const
}

export function getCorporateInvitedUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.invited.users.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.invited.users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateInvitedUsersQueryKey>
  >({
    queryKey: getCorporateInvitedUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.invited.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateInvitedUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.invited.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.invited.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateIpQueryKey() {
  return ['corporate', '/corporate/ip'] as const
}

export function getCorporateIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateIpQueryKey>
  >({
    queryKey: getCorporateIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporateIp<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateIp<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.ip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateIpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateIpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateMasterAccountQueryKey() {
  return ['corporate', '/corporate/masterAccount'] as const
}

export function getCorporateMasterAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.masterAccount.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.masterAccount.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateMasterAccountQueryKey>
  >({
    queryKey: getCorporateMasterAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.masterAccount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateMasterAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.masterAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateMasterAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateMasterAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.masterAccount.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.masterAccount.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateMasterAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.masterAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateMasterAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getCorporateSubAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.get>>['error'], null>,
>(options: Parameters<typeof client.corporate.subAccount.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.subAccount.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateSubAccountQueryKey>
  >({
    queryKey: getCorporateSubAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.subAccount.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.corporate.subAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCorporateSubAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateSubAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.subAccount.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.subAccount.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.corporate.subAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCorporateSubAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.corporate.subAccount>[0],
) {
  return ['corporate', '/corporate/subAccount/{id}', params] as const
}

export function getCorporateSubAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateSubAccountIdQueryKey>
  >({
    queryKey: getCorporateSubAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate
        .subAccount(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountIdQueryKey>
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
      ...getCorporateSubAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporateSubAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.subAccount>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateSubAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.subAccount>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporateSubAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.corporate.subAccount>[0]) {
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
      const { data, error } = await client.corporate.subAccount(params).delete(body, options)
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
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.corporate.subAccount>[0]) {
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
        .subAccount(params)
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
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.corporate.subAccount>[0]) {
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
      const { data, error } = await client.corporate.subAccount(params).plan.put(body, options)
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
  params: Parameters<typeof client.corporate.subAccount>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.corporate.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.corporate.user.invitation>>[0],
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
        .invitation(params)(params2)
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
  params: Parameters<typeof client.corporate.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.corporate.user.invitation>>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.corporate.user.revoke>[0]) {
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
      const { data, error } = await client.corporate.user.revoke(params).delete(body, options)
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
  params: Parameters<typeof client.corporate.user.revoke>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.corporate.user>[0],
) {
  return ['corporate', '/corporate/user/{email}/permissions', params] as const
}

export function getCorporateUserEmailPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user>[0],
  options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
  >({
    queryKey: getCorporateUserEmailPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate
        .user(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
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
      ...getCorporateUserEmailPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporateUserEmailPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporate.user>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUserEmailPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporate.user>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporateUserEmailPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.corporate.user>[0]) {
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
      const { data, error } = await client.corporate.user(params).permissions.put(body, options)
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
  params: Parameters<typeof client.corporate.user>[0],
  options?: {
    mutation?: Omit<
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

export function getOrganizationActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.organization.activities.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.activities.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationActivitiesQueryKey>
  >({
    queryKey: getOrganizationActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationInvitedUsersQueryKey() {
  return ['organization', '/organization/invited/users'] as const
}

export function getOrganizationInvitedUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.invited.users.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.organization.invited.users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.invited.users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationInvitedUsersQueryKey>
  >({
    queryKey: getOrganizationInvitedUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.invited.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.invited.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationInvitedUsers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.invited.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationInvitedUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.invited.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationInvitedUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationRolesQueryKey(
  options?: Parameters<typeof client.organization.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/roles', keyArgs] as const
}

export function getOrganizationRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.organization.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesQueryKey>
  >({
    queryKey: getOrganizationRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.organization.roles>[0],
) {
  return ['organization', '/organization/roles/{roleId}', params] as const
}

export function getOrganizationRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
  >({
    queryKey: getOrganizationRolesRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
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
      ...getOrganizationRolesRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationRolesRoleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organization.roles>[0]) {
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
      const { data, error } = await client.organization.roles(params).put(body, options)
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
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organization.roles>[0]) {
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
      const { data, error } = await client.organization.roles(params).delete(body, options)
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
  params: Parameters<typeof client.organization.roles>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organization.user.invitation.revoke>[0]) {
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
        .revoke(params)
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
  params: Parameters<typeof client.organization.user.invitation.revoke>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization.user.invitation.revoke>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organization.user.invitation.revoke>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.organization.user.invitation.revoke>['put']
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
  params: Parameters<typeof client.organization.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.organization.user.invitation>>[0],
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
        .invitation(params)(params2)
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
  params: Parameters<typeof client.organization.user.invitation>[0],
  params2: Parameters<ReturnType<typeof client.organization.user.invitation>>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organization.user>[0],
) {
  return ['organization', '/organization/user/{email}/permissions', params] as const
}

export function getOrganizationUserEmailPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user>[0],
  options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
  >({
    queryKey: getOrganizationUserEmailPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization
        .user(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organization.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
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
      ...getOrganizationUserEmailPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationUserEmailPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization.user>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationUserEmailPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization.user>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationUserEmailPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProcessesQueryKey(options?: Parameters<typeof client.processes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['processes', '/processes', keyArgs] as const
}

export function getProcessesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(options?: Parameters<typeof client.processes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProcessesQueryKey>
  >({
    queryKey: getProcessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.processes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProcesses<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.processes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProcessesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProcesses<
  TData = Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.processes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.processes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProcessesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.processes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProcessesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProcessesProcessIdQueryKey(params: Parameters<typeof client.processes>[0]) {
  return ['processes', '/processes/{processId}', params] as const
}

export function getProcessesProcessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.processes>[0],
  options?: Parameters<ReturnType<typeof client.processes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProcessesProcessIdQueryKey>
  >({
    queryKey: getProcessesProcessIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .processes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProcessesProcessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.processes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProcessesProcessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.processes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProcessesProcessIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProcessesProcessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.processes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.processes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProcessesProcessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.processes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProcessesProcessIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSendersQueryKey(options?: Parameters<typeof client.senders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['senders', '/senders', keyArgs] as const
}

export function getSendersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(options?: Parameters<typeof client.senders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendersQueryKey>
  >({
    queryKey: getSendersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSenders<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSenders<
  TData = Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.senders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.senders.post>[0]
          options?: Parameters<typeof client.senders.post>[1]
        },
        TOnMutateResult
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

export function getSendersDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.senders.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendersDomainsQueryKey>
  >({
    queryKey: getSendersDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senders.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSendersDomains<
  TData = Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersDomains<
  TData = Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.senders.domains.post>[0]
          options?: Parameters<typeof client.senders.domains.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.senders.domains>[0],
) {
  return ['senders', '/senders/domains/{domainName}', params] as const
}

export function getSendersDomainsDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSendersDomainsDomainNameQueryKey>
  >({
    queryKey: getSendersDomainsDomainNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senders
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersDomainsDomainNameQueryKey>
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
      ...getSendersDomainsDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSendersDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersDomainsDomainNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSendersDomainsDomainNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.senders.domains>[0]) {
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
      const { data, error } = await client.senders.domains(params).delete(body, options)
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
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.senders.domains>[0]) {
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
      const { data, error } = await client.senders.domains(params).authenticate.put(body, options)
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
  params: Parameters<typeof client.senders.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getSendersIpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(options?: Parameters<typeof client.senders.ips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSendersIpsQueryKey>
  >({
    queryKey: getSendersIpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.senders.ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSendersIps<
  TData = Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersIps<
  TData = Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.senders.ips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.senders.ips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSendersIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.senders.ips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSendersSenderIdMutationKey() {
  return ['senders', '/senders/{senderId}', 'PUT'] as const
}

export function getPutSendersSenderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.senders>[0]) {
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
      const { data, error } = await client.senders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.senders>[0]) {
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
      const { data, error } = await client.senders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSendersSenderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.senders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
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

export function getSendersSenderIdIpsQueryKey(params: Parameters<typeof client.senders>[0]) {
  return ['senders', '/senders/{senderId}/ips', params] as const
}

export function getSendersSenderIdIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSendersSenderIdIpsQueryKey>
  >({
    queryKey: getSendersSenderIdIpsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .senders(params)
        .ips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.senders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSendersSenderIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSendersSenderIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.senders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.senders>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSendersSenderIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.senders>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSendersSenderIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.senders>[0]) {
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
      const { data, error } = await client.senders(params).validate.put(body, options)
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
  params: Parameters<typeof client.senders>[0],
  options?: {
    mutation?: Omit<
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

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.export.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.export.post>[0]
          options?: Parameters<typeof client.webhooks.export.post>[1]
        },
        TOnMutateResult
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

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'PUT'] as const
}

export function getPutWebhooksWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.webhooks>[0]) {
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
      const { data, error } = await client.webhooks(params).delete(body, options)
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
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: Omit<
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

export function getFeedsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(options?: Parameters<typeof client.feeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsQueryKey>
  >({
    queryKey: getFeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feeds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeeds<
  TData = Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.feeds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.feeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feeds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feeds.post>[0]
          options?: Parameters<typeof client.feeds.post>[1]
        },
        TOnMutateResult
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

export function getFeedsUuidQueryKey(params: Parameters<typeof client.feeds>[0]) {
  return ['feeds', '/feeds/{uuid}', params] as const
}

export function getFeedsUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: Parameters<ReturnType<typeof client.feeds>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFeedsUuidQueryKey>
  >({
    queryKey: getFeedsUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .feeds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeedsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFeedsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFeedsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFeedsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFeedsUuidMutationKey() {
  return ['feeds', '/feeds/{uuid}', 'PUT'] as const
}

export function getPutFeedsUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.feeds>[0]) {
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
      const { data, error } = await client.feeds(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.feeds>[0]) {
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
      const { data, error } = await client.feeds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFeedsUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.feeds>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.feeds>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.objects>[0]) {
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
      const { data, error } = await client.objects(params).batch.upsert.post(body, options)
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
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.objects>[0],
  options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/records', params, keyArgs] as const
}

export function getObjectsObjectTypeRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
  >({
    queryKey: getObjectsObjectTypeRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .objects(params)
        .records.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.objects>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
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
      ...getObjectsObjectTypeRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObjectsObjectTypeRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getObjectsObjectTypeRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.objects>[0]) {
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
      const { data, error } = await client.objects(params).batch.delete.post(body, options)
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
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.objects>[0],
  options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/{object_type}/associated-records', params, keyArgs] as const
}

export function getObjectsObjectTypeAssociatedRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
  >({
    queryKey: getObjectsObjectTypeAssociatedRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .objects(params)
        ['associated-records'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.objects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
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
      ...getObjectsObjectTypeAssociatedRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseObjectsObjectTypeAssociatedRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['associated-records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectTypeAssociatedRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects>['associated-records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getObjectsObjectTypeAssociatedRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.post>[0]
          options?: Parameters<typeof client.contacts.post>[1]
        },
        TOnMutateResult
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

export function getContactsAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.attributes.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.attributes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.attributes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsAttributesQueryKey>
  >({
    queryKey: getContactsAttributesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.attributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.attributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.attributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.contacts.attributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.attributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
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
      const { data, error } = await client.contacts.attributes(params)(params2).put(body, options)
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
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
      const { data, error } = await client.contacts.attributes(params)(params2).post(body, options)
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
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
        .attributes(params)(params2)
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.contacts.attributes>>['delete']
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>>[0],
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
        .attributes(params)(params2)(params3)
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
  params: Parameters<typeof client.contacts.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contacts.attributes>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.contacts.attributes>>>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.batch.post>[0]
          options?: Parameters<typeof client.contacts.batch.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.export.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.export.post>[0]
          options?: Parameters<typeof client.contacts.export.post>[1]
        },
        TOnMutateResult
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

export function getContactsFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsFoldersQueryKey>
  >({
    queryKey: getContactsFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactsFolders<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsFolders<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.folders.post>[0]
          options?: Parameters<typeof client.contacts.folders.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.contacts.folders>[0],
) {
  return ['contacts', '/contacts/folders/{folderId}', params] as const
}

export function getContactsFoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsFoldersFolderIdQueryKey>
  >({
    queryKey: getContactsFoldersFolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdQueryKey>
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
      ...getContactsFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.contacts.folders>[0]) {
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
      const { data, error } = await client.contacts.folders(params).put(body, options)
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
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.contacts.folders>[0]) {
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
      const { data, error } = await client.contacts.folders(params).delete(body, options)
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
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.contacts.folders>[0],
  options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/folders/{folderId}/lists', params, keyArgs] as const
}

export function getContactsFoldersFolderIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
  >({
    queryKey: getContactsFoldersFolderIdListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .folders(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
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
      ...getContactsFoldersFolderIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsFoldersFolderIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.folders>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsFoldersFolderIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.folders>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsFoldersFolderIdListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.import.post>[0]
          options?: Parameters<typeof client.contacts.import.post>[1]
        },
        TOnMutateResult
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

export function getContactsListsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsListsQueryKey>
  >({
    queryKey: getContactsListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactsLists<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsLists<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.lists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.lists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.lists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.lists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contacts.lists.post>[0]
          options?: Parameters<typeof client.contacts.lists.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}', params, keyArgs] as const
}

export function getContactsListsListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsListsListIdQueryKey>
  >({
    queryKey: getContactsListsListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdQueryKey>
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
      ...getContactsListsListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsListsListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.contacts.lists>[0]) {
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
      const { data, error } = await client.contacts.lists(params).put(body, options)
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.contacts.lists>[0]) {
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
      const { data, error } = await client.contacts.lists(params).delete(body, options)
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/lists/{listId}/contacts', params, keyArgs] as const
}

export function getContactsListsListIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsListsListIdContactsQueryKey>
  >({
    queryKey: getContactsListsListIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts
        .lists(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdContactsQueryKey>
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
      ...getContactsListsListIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsListsListIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsListsListIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts.lists>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsListsListIdContactsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.contacts.lists>[0]) {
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
      const { data, error } = await client.contacts.lists(params).contacts.add.post(body, options)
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts.lists>['contacts']['add']['post']>>,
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
>(params: Parameters<typeof client.contacts.lists>[0]) {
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
        .lists(params)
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
  params: Parameters<typeof client.contacts.lists>[0],
  options?: {
    mutation?: Omit<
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

export function getContactsSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsSegmentsQueryKey>
  >({
    queryKey: getContactsSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.contacts.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.segments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsConsentGroupsQueryKey(
  options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/consent-groups', keyArgs] as const
}

export function getContactsConsentGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsConsentGroupsQueryKey>
  >({
    queryKey: getContactsConsentGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts['consent-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsConsentGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsConsentGroups<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contacts)['consent-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.contacts)['consent-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsConsentGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
) {
  return ['contacts', '/contacts/consent-groups/{id}', params] as const
}

export function getContactsConsentGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsConsentGroupsIdQueryKey>
  >({
    queryKey: getContactsConsentGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts['consent-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsIdQueryKey>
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
      ...getContactsConsentGroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsConsentGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.contacts)['consent-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsConsentGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.contacts)['consent-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsConsentGroupsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<(typeof client.contacts)['consent-groups']>[0]) {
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
      const { data, error } = await client.contacts['consent-groups'](params).put(body, options)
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
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<(typeof client.contacts)['consent-groups']>[0]) {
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
      const { data, error } = await client.contacts['consent-groups'](params).delete(body, options)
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
  params: Parameters<(typeof client.contacts)['consent-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}', params, keyArgs] as const
}

export function getContactsIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdentifierQueryKey>
  >({
    queryKey: getContactsIdentifierQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdentifierQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdentifierQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutContactsIdentifierMutationKey() {
  return ['contacts', '/contacts/{identifier}', 'PUT'] as const
}

export function getPutContactsIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.contacts>[0]) {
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
      const { data, error } = await client.contacts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactsIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.contacts>[0]) {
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
      const { data, error } = await client.contacts(params).delete(body, options)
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts/{identifier}/campaignStats', params, keyArgs] as const
}

export function getContactsIdentifierCampaignStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
  >({
    queryKey: getContactsIdentifierCampaignStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .campaignStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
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
      ...getContactsIdentifierCampaignStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsIdentifierCampaignStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['campaignStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdentifierCampaignStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['campaignStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsIdentifierCampaignStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.conversations.messages>[0],
) {
  return ['conversations', '/conversations/messages/{id}', params] as const
}

export function getConversationsMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsMessagesIdQueryKey>
  >({
    queryKey: getConversationsMessagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesIdQueryKey>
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
      ...getConversationsMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.conversations.messages>[0]) {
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
      const { data, error } = await client.conversations.messages(params).put(body, options)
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
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.conversations.messages>[0]) {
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
      const { data, error } = await client.conversations.messages(params).delete(body, options)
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
  params: Parameters<typeof client.conversations.messages>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.conversations.pushedMessages>[0],
) {
  return ['conversations', '/conversations/pushedMessages/{id}', params] as const
}

export function getConversationsPushedMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
  >({
    queryKey: getConversationsPushedMessagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversations
        .pushedMessages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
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
      ...getConversationsPushedMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversationsPushedMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversations.pushedMessages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsPushedMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversations.pushedMessages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversationsPushedMessagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.conversations.pushedMessages>[0]) {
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
      const { data, error } = await client.conversations.pushedMessages(params).put(body, options)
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
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.conversations.pushedMessages>[0]) {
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
        .pushedMessages(params)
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
  params: Parameters<typeof client.conversations.pushedMessages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesQueryKey>
  >({
    queryKey: getCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategories<
  TData = Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.categories.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.categories.post>[0]
          options?: Parameters<typeof client.categories.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.categories.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.categories.batch.post>[0]
          options?: Parameters<typeof client.categories.batch.post>[1]
        },
        TOnMutateResult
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

export function getCategoriesIdQueryKey(params: Parameters<typeof client.categories>[0]) {
  return ['categories', '/categories/{id}', params] as const
}

export function getCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: Parameters<ReturnType<typeof client.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesIdQueryKey>
  >({
    queryKey: getCategoriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCouponCollectionsQueryKey(
  options?: Parameters<typeof client.couponCollections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['couponCollections', '/couponCollections', keyArgs] as const
}

export function getCouponCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.couponCollections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.get>>['error'], null>,
>(options?: Parameters<typeof client.couponCollections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCouponCollectionsQueryKey>
  >({
    queryKey: getCouponCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.couponCollections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.couponCollections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCouponCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCouponCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.couponCollections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.couponCollections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.couponCollections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.couponCollections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCouponCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.couponCollections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.couponCollections.post>[0]
          options?: Parameters<typeof client.couponCollections.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.couponCollections>[0],
) {
  return ['couponCollections', '/couponCollections/{id}', params] as const
}

export function getCouponCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.couponCollections>[0],
  options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCouponCollectionsIdQueryKey>
  >({
    queryKey: getCouponCollectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .couponCollections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsIdQueryKey>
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
      ...getCouponCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCouponCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.couponCollections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCouponCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.couponCollections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCouponCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.couponCollections>[0]) {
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
      const { data, error } = await client.couponCollections(params).patch(body, options)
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
  params: Parameters<typeof client.couponCollections>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.coupons.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.coupons.post>[0]
          options?: Parameters<typeof client.coupons.post>[1]
        },
        TOnMutateResult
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

export function getEcommerceAttributionMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
  >({
    queryKey: getEcommerceAttributionMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.attribution.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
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
      ...getEcommerceAttributionMetricsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionMetrics<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.attribution.metrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ecommerce.attribution.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcommerceAttributionMetricsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(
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

export function getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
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
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
  >({
    queryKey: getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.attribution
        .metrics(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionMetricsConversionSourceConversionSourceId<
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
  params: Parameters<typeof client.ecommerce.attribution.metrics>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.metrics>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.metrics>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getEcommerceAttributionMetricsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(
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

export function getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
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
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
  >({
    queryKey: getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.attribution
        .products(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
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
      ...getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceAttributionProductsConversionSourceConversionSourceId<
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
  params: Parameters<typeof client.ecommerce.attribution.products>[0],
  params2: Parameters<ReturnType<typeof client.ecommerce.attribution.products>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ecommerce.attribution.products>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getEcommerceAttributionProductsConversionSourceConversionSourceIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEcommerceConfigDisplayCurrencyQueryKey() {
  return ['ecommerce', '/ecommerce/config/displayCurrency'] as const
}

export function getEcommerceConfigDisplayCurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
  >({
    queryKey: getEcommerceConfigDisplayCurrencyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ecommerce.config.displayCurrency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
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
      ...getEcommerceConfigDisplayCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEcommerceConfigDisplayCurrency<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.ecommerce.config.displayCurrency.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEcommerceConfigDisplayCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ecommerce.config.displayCurrency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEcommerceConfigDisplayCurrencyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersQueryKey>
  >({
    queryKey: getOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.orders.status.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.orders.status.post>[0]
          options?: Parameters<typeof client.orders.status.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.payments.requests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.payments.requests.post>[0]
          options?: Parameters<typeof client.payments.requests.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.payments.requests>[0],
) {
  return ['payments', '/payments/requests/{id}', params] as const
}

export function getPaymentsRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.requests>[0],
  options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsRequestsIdQueryKey>
  >({
    queryKey: getPaymentsRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments
        .requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentsRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentsRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payments.requests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentsRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments.requests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentsRequestsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.payments.requests>[0]) {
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
      const { data, error } = await client.payments.requests(params).delete(body, options)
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
  params: Parameters<typeof client.payments.requests>[0],
  options?: {
    mutation?: Omit<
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

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.products.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.products.post>[0]
          options?: Parameters<typeof client.products.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.products.batch.post>[0]
          options?: Parameters<typeof client.products.batch.post>[1]
        },
        TOnMutateResult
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

export function getProductsIdQueryKey(params: Parameters<typeof client.products>[0]) {
  return ['products', '/products/{id}', params] as const
}

export function getProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: Parameters<ReturnType<typeof client.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductsIdQueryKey>
  >({
    queryKey: getProductsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.products>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.products>[0],
  params2: Parameters<ReturnType<typeof client.products>['alerts']>[0],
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
      const { data, error } = await client.products(params).alerts(params2).post(body, options)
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
  params: Parameters<typeof client.products>[0],
  params2: Parameters<ReturnType<typeof client.products>['alerts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.post>[0]
          options?: Parameters<typeof client.events.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.events.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.events.batch.post>[0]
          options?: Parameters<typeof client.events.batch.post>[1]
        },
        TOnMutateResult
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

export function getInboundEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(options?: Parameters<typeof client.inbound.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboundEventsQueryKey>
  >({
    queryKey: getInboundEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbound.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInboundEvents<
  TData = Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboundEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboundEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboundEvents<
  TData = Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inbound.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboundEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbound.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboundEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboundEventsUuidQueryKey(params: Parameters<typeof client.inbound.events>[0]) {
  return ['inbound', '/inbound/events/{uuid}', params] as const
}

export function getInboundEventsUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.events>[0],
  options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundEventsUuidQueryKey>
  >({
    queryKey: getInboundEventsUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbound
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inbound.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundEventsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboundEventsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInboundEventsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundEventsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboundEventsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInboundAttachmentsDownloadTokenQueryKey(
  params: Parameters<typeof client.inbound.attachments>[0],
) {
  return ['inbound', '/inbound/attachments/{downloadToken}', params] as const
}

export function getInboundAttachmentsDownloadTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.attachments>[0],
  options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
  >({
    queryKey: getInboundAttachmentsDownloadTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbound
        .attachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.inbound.attachments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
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
      ...getInboundAttachmentsDownloadTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInboundAttachmentsDownloadToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inbound.attachments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inbound.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInboundAttachmentsDownloadTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inbound.attachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInboundAttachmentsDownloadTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/balance/programs/{pid}/active-balance', params, keyArgs] as const
}

export function getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidActiveBalanceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['active-balance'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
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
      ...getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidActiveBalance<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.balance.programs>['active-balance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyBalanceProgramsPidActiveBalanceQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidActiveBalanceQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['balance-definitions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.balance.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['balance-definitions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitionsBdid<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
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
        .programs(params)
        ['balance-definitions'](params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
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
        .programs(params)
        ['balance-definitions'](params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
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
        .programs(params)
        ['balance-definitions'](params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<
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
  return queryOptions<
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
    ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['balance-definitions'](params2)
        .limits(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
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
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlid<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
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
        .programs(params)
        ['balance-definitions'](params2)
        .limits(params3)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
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
        .programs(params)
        ['balance-definitions'](params2)
        .limits(params3)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.balance.programs>['balance-definitions']>['limits']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/balance/programs/{pid}/contact-balances', params, keyArgs] as const
}

export function getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['contact-balances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidContactBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['contact-balances'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidContactBalances<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidContactBalancesQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidContactBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.balance.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.loyalty.balance.programs>['subscriptions']
    >['balances']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        .subscriptions(params2)
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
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
      ...getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidSubscriptionsCidBalances<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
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
        .programs(params)
        .subscriptions(params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['subscriptions']>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: Parameters<
    ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.loyalty.balance.programs>['transaction-history']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
  >({
    queryKey: getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.balance
        .programs(params)
        ['transaction-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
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
      ...getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyBalanceProgramsPidTransactionHistory<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyBalanceProgramsPidTransactionHistoryQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyBalanceProgramsPidTransactionHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.balance.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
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
        .programs(params)
        .transactions(params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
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
        .programs(params)
        .transactions(params2)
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
  params: Parameters<typeof client.loyalty.balance.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.balance.programs>['transactions']>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyConfigProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.get>>['error'], null>,
>(options?: Parameters<typeof client.loyalty.config.programs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.config.programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loyalty.config.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoyaltyConfigProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loyalty.config.programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.loyalty.config.programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loyalty.config.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoyaltyConfigProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
) {
  return ['loyalty', '/loyalty/config/programs/{pid}', params] as const
}

export function getLoyaltyConfigProgramsPidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsPidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.config
        .programs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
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
      ...getLoyaltyConfigProgramsPidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigProgramsPid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLoyaltyConfigProgramsPidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
      const { data, error } = await client.loyalty.config.programs(params).put(body, options)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
      const { data, error } = await client.loyalty.config.programs(params).delete(body, options)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
      const { data, error } = await client.loyalty.config.programs(params).patch(body, options)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/config/programs/{pid}/account-info', params, keyArgs] as const
}

export function getLoyaltyConfigProgramsPidAccountInfoQueryOptions<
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
  >({
    queryKey: getLoyaltyConfigProgramsPidAccountInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.config
        .programs(params)
        ['account-info'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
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
      ...getLoyaltyConfigProgramsPidAccountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyConfigProgramsPidAccountInfo<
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.config.programs>['account-info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyConfigProgramsPidAccountInfoQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyConfigProgramsPidAccountInfoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.config.programs>['contact']>[0],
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
        .programs(params)
        .contact(params2)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.config.programs>['contact']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.loyalty.config.programs>['publish']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.loyalty.config.programs>['publish']['post']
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.config.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.config.programs>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>['codes-count']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.offer
        .programs(params)
        ['code-pools'](params2)
        ['codes-count'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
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
      ...getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidCodePoolsCpidCodesCount<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['code-pools']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidOffersQueryKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/offers', params, keyArgs] as const
}

export function getLoyaltyOfferProgramsPidOffersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidOffersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.offer
        .programs(params)
        .offers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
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
      ...getLoyaltyOfferProgramsPidOffersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidOffers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.offer.programs>['offers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLoyaltyOfferProgramsPidOffersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.offer.programs>[0]) {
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
      const { data, error } = await client.loyalty.offer.programs(params).offers.post(body, options)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.offer.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.offer.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']>[0],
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
        .programs(params)
        .rewards.redeem(params2)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']['redeem']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.offer.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.loyalty.offer.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyOfferProgramsPidRewardsRidQueryOptions<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['rewards']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidRewardsRidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.offer
        .programs(params)
        .rewards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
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
      ...getLoyaltyOfferProgramsPidRewardsRidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidRewardsRid<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.offer.programs>['rewards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyOfferProgramsPidRewardsRidQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyOfferProgramsPidRewardsRidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoyaltyOfferProgramsPidVouchersQueryKey(
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/offer/programs/{pid}/vouchers', params, keyArgs] as const
}

export function getLoyaltyOfferProgramsPidVouchersQueryOptions<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
  >({
    queryKey: getLoyaltyOfferProgramsPidVouchersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.offer
        .programs(params)
        .vouchers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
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
      ...getLoyaltyOfferProgramsPidVouchersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyOfferProgramsPidVouchers<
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
  params: Parameters<typeof client.loyalty.offer.programs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyOfferProgramsPidVouchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.loyalty.offer.programs>['vouchers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getLoyaltyOfferProgramsPidVouchersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
  >[0],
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
        .programs(params)
        .contacts(params2)
        .tiers(params3)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['contacts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['contacts']>['tiers']
  >[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tier-groups', params, keyArgs] as const
}

export function getLoyaltyTierProgramsPidTierGroupsQueryOptions<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTierGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.tier
        .programs(params)
        ['tier-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTierGroups<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLoyaltyTierProgramsPidTierGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.loyalty.tier.programs>[0]) {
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
        .programs(params)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    mutation?: Omit<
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

export function getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTierGroupsGidQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.tier
        .programs(params)
        ['tier-groups'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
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
      ...getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTierGroupsGid<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getLoyaltyTierProgramsPidTierGroupsGidQueryKey>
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
  return useSuspenseQuery(
    {
      ...getLoyaltyTierProgramsPidTierGroupsGidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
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
        .programs(params)
        ['tier-groups'](params2)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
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
        .programs(params)
        ['tier-groups'](params2)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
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
        .programs(params)
        ['tier-groups'](params2)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tier-groups']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['loyalty', '/loyalty/tier/programs/{pid}/tiers', params, keyArgs] as const
}

export function getLoyaltyTierProgramsPidTiersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
  >({
    queryKey: getLoyaltyTierProgramsPidTiersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loyalty.tier
        .programs(params)
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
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
      ...getLoyaltyTierProgramsPidTiersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLoyaltyTierProgramsPidTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLoyaltyTierProgramsPidTiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLoyaltyTierProgramsPidTiersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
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
        .programs(params)
        .tiers(params2)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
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
        .programs(params)
        .tiers(params2)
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
  params: Parameters<typeof client.loyalty.tier.programs>[0],
  params2: Parameters<ReturnType<typeof client.loyalty.tier.programs>['tiers']>[0],
  options?: {
    mutation?: Omit<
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

export function getWalletPassesPassIdInstallUrlContactIdQueryOptions<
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
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
  >({
    queryKey: getWalletPassesPassIdInstallUrlContactIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wallet
        .passes(params)
        .installUrl(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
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
      ...getWalletPassesPassIdInstallUrlContactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWalletPassesPassIdInstallUrlContactId<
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
  params: Parameters<typeof client.wallet.passes>[0],
  params2: Parameters<ReturnType<typeof client.wallet.passes>['installUrl']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.wallet.passes>['installUrl']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWalletPassesPassIdInstallUrlContactIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getWalletPassesPassIdInstallUrlContactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.wallet.passes>[0]) {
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
      const { data, error } = await client.wallet.passes(params).redeem.post(body, options)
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
  params: Parameters<typeof client.wallet.passes>[0],
  options?: {
    mutation?: Omit<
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

export function getAutomationCatalogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.catalog.get>>['error'], null>,
>(options?: Parameters<typeof client.automation.catalog.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationCatalogQueryKey>
  >({
    queryKey: getAutomationCatalogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.catalog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutomationCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomationCatalog<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.catalog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.catalog.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.automation.catalog.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.catalog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutomationCatalogQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAutomationCatalogTypeSchemaQueryKey(
  params: Parameters<typeof client.automation.catalog>[0],
) {
  return ['automation', '/automation/catalog/{type}/schema', params] as const
}

export function getAutomationCatalogTypeSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.catalog>[0],
  options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
  >({
    queryKey: getAutomationCatalogTypeSchemaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation
        .catalog(params)
        .schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automation.catalog>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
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
      ...getAutomationCatalogTypeSchemaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationCatalogTypeSchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.catalog>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.catalog>['schema']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationCatalogTypeSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.catalog>['schema']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationCatalogTypeSchemaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getAutomationWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.automation.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automation.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsQueryKey>
  >({
    queryKey: getAutomationWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.automation.workflows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAutomationWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflows<
  TData = Extract<
    Awaited<ReturnType<typeof client.automation.workflows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.automation.workflows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automation.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAutomationWorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows/{workflowId}', params, keyArgs] as const
}

export function getAutomationWorkflowsWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getAutomationWorkflowsWorkflowIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationWorkflowsWorkflowIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.automation.workflows>[0]) {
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
      const { data, error } = await client.automation.workflows(params).put(body, options)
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/workflows/{workflowId}/metrics', params, keyArgs] as const
}

export function getAutomationWorkflowsWorkflowIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
  >({
    queryKey: getAutomationWorkflowsWorkflowIdMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation
        .workflows(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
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
      ...getAutomationWorkflowsWorkflowIdMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationWorkflowsWorkflowIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.automation.workflows>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationWorkflowsWorkflowIdMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation.workflows>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationWorkflowsWorkflowIdMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.automation.workflows>[0]) {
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
      const { data, error } = await client.automation.workflows(params).status.put(body, options)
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
  params: Parameters<typeof client.automation.workflows>[0],
  options?: {
    mutation?: Omit<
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

export function getEmailCampaignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.emailCampaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsQueryKey>
  >({
    queryKey: getEmailCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.emailCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmailCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emailCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.emailCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.emailCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.emailCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.emailCampaigns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.emailCampaigns.post>[0]
          options?: Parameters<typeof client.emailCampaigns.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emailCampaigns', '/emailCampaigns/{campaignId}', params, keyArgs] as const
}

export function getEmailCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emailCampaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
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
      ...getEmailCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).put(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).delete(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.emailCampaigns>[0],
) {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/abTestCampaignResult', params] as const
}

export function getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emailCampaigns(params)
        .abTestCampaignResult.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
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
      ...getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignIdAbTestCampaignResult<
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdAbTestCampaignResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['abTestCampaignResult']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailCampaignsCampaignIdAbTestCampaignResultQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
        .emailCampaigns(params)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.emailCampaigns>['exportRecipients']['post']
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).sendNow.post(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).sendReport.post(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).sendTest.post(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.emailCampaigns>[0],
) {
  return ['emailCampaigns', '/emailCampaigns/{campaignId}/sharedUrl', params] as const
}

export function getEmailCampaignsCampaignIdSharedUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
  >({
    queryKey: getEmailCampaignsCampaignIdSharedUrlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emailCampaigns(params)
        .sharedUrl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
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
      ...getEmailCampaignsCampaignIdSharedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmailCampaignsCampaignIdSharedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailCampaignsCampaignIdSharedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emailCampaigns>['sharedUrl']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmailCampaignsCampaignIdSharedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.emailCampaigns>[0]) {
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
      const { data, error } = await client.emailCampaigns(params).status.put(body, options)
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
  params: Parameters<typeof client.emailCampaigns>[0],
  options?: {
    mutation?: Omit<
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

export function getSmsCampaignsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.smsCampaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmsCampaignsQueryKey>
  >({
    queryKey: getSmsCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smsCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmsCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smsCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmsCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmsCampaigns<
  TData = Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smsCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smsCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smsCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmsCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.smsCampaigns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.smsCampaigns.post>[0]
          options?: Parameters<typeof client.smsCampaigns.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.smsCampaigns>[0],
) {
  return ['smsCampaigns', '/smsCampaigns/{campaignId}', params] as const
}

export function getSmsCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
  >({
    queryKey: getSmsCampaignsCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .smsCampaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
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
      ...getSmsCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmsCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smsCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmsCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smsCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmsCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).put(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).delete(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).exportRecipients.post(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).sendNow.post(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).sendReport.post(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).sendTest.post(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smsCampaigns>[0]) {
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
      const { data, error } = await client.smsCampaigns(params).status.put(body, options)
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
  params: Parameters<typeof client.smsCampaigns>[0],
  options?: {
    mutation?: Omit<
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

export function getWhatsappCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>['error'], null>,
>(options?: Parameters<typeof client.whatsappCampaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsQueryKey>
  >({
    queryKey: getWhatsappCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsappCampaigns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhatsappCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhatsappCampaignsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.whatsappCampaigns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.whatsappCampaigns.post>[0]
          options?: Parameters<typeof client.whatsappCampaigns.post>[1]
        },
        TOnMutateResult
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

export function getWhatsappCampaignsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>['error'], null>,
>(options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
  >({
    queryKey: getWhatsappCampaignsConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsappCampaigns.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhatsappCampaignsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whatsappCampaigns.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsappCampaigns.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhatsappCampaignsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWhatsappCampaignsTemplateListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
  >({
    queryKey: getWhatsappCampaignsTemplateListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsappCampaigns['template-list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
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
      ...getWhatsappCampaignsTemplateListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsTemplateList<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.whatsappCampaigns)['template-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsTemplateListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.whatsappCampaigns)['template-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWhatsappCampaignsTemplateListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.whatsappCampaigns.template.approval>[0]) {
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
        .approval(params)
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
  params: Parameters<typeof client.whatsappCampaigns.template.approval>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.whatsappCampaigns>[0],
) {
  return ['whatsappCampaigns', '/whatsappCampaigns/{campaignId}', params] as const
}

export function getWhatsappCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
  >({
    queryKey: getWhatsappCampaignsCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .whatsappCampaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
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
      ...getWhatsappCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWhatsappCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.whatsappCampaigns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whatsappCampaigns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWhatsappCampaignsCampaignIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.whatsappCampaigns>[0]) {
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
      const { data, error } = await client.whatsappCampaigns(params).put(body, options)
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
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.whatsappCampaigns>[0]) {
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
      const { data, error } = await client.whatsappCampaigns(params).delete(body, options)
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
  params: Parameters<typeof client.whatsappCampaigns>[0],
  options?: {
    mutation?: Omit<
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

export function getCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: Parameters<typeof client.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesQueryKey>
  >({
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.companies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.companies.post>[0]
          options?: Parameters<typeof client.companies.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.companies.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.companies.import.post>[0]
          options?: Parameters<typeof client.companies.import.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<(typeof client.companies)['link-unlink']>[0]) {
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
      const { data, error } = await client.companies['link-unlink'](params).patch(body, options)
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
  params: Parameters<(typeof client.companies)['link-unlink']>[0],
  options?: {
    mutation?: Omit<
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

export function getCompaniesIdQueryKey(params: Parameters<typeof client.companies>[0]) {
  return ['companies', '/companies/{id}', params] as const
}

export function getCompaniesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesIdQueryKey>
  >({
    queryKey: getCompaniesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.companies>[0]) {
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
      const { data, error } = await client.companies(params).delete(body, options)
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
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.companies>[0]) {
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
      const { data, error } = await client.companies(params).patch(body, options)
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
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.attributes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.attributes.post>[0]
          options?: Parameters<typeof client.crm.attributes.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.crm.attributes>[0]) {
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
      const { data, error } = await client.crm.attributes(params).delete(body, options)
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
  params: Parameters<typeof client.crm.attributes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.crm.attributes>[0]) {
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
      const { data, error } = await client.crm.attributes(params).patch(body, options)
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
  params: Parameters<typeof client.crm.attributes>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmAttributesCompaniesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.companies.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.attributes.companies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmAttributesCompaniesQueryKey>
  >({
    queryKey: getCrmAttributesCompaniesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.attributes.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAttributesCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmAttributesCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmAttributesCompanies<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.attributes.companies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAttributesCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmAttributesCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmAttributesDealsQueryKey() {
  return ['crm', '/crm/attributes/deals'] as const
}

export function getCrmAttributesDealsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.attributes.deals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmAttributesDealsQueryKey>
  >({
    queryKey: getCrmAttributesDealsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.attributes.deals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAttributesDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmAttributesDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmAttributesDeals<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.attributes.deals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.attributes.deals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmAttributesDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.attributes.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmAttributesDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmDealsQueryKey(options?: Parameters<typeof client.crm.deals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/deals', keyArgs] as const
}

export function getCrmDealsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.deals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmDealsQueryKey>
  >({
    queryKey: getCrmDealsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.deals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmDeals<
  TData = Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmDeals<
  TData = Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.deals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.deals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmDealsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.deals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmDealsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.deals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.deals.post>[0]
          options?: Parameters<typeof client.crm.deals.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.deals.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.deals.import.post>[0]
          options?: Parameters<typeof client.crm.deals.import.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<(typeof client.crm.deals)['link-unlink']>[0]) {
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
      const { data, error } = await client.crm.deals['link-unlink'](params).patch(body, options)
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
  params: Parameters<(typeof client.crm.deals)['link-unlink']>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmDealsIdQueryKey(params: Parameters<typeof client.crm.deals>[0]) {
  return ['crm', '/crm/deals/{id}', params] as const
}

export function getCrmDealsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmDealsIdQueryKey>
  >({
    queryKey: getCrmDealsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .deals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmDealsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmDealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmDealsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmDealsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.deals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmDealsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.deals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmDealsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.crm.deals>[0]) {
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
      const { data, error } = await client.crm.deals(params).delete(body, options)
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
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.crm.deals>[0]) {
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
      const { data, error } = await client.crm.deals(params).patch(body, options)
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
  params: Parameters<typeof client.crm.deals>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmFilesQueryKey>
  >({
    queryKey: getCrmFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmFiles<
  TData = Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFiles<
  TData = Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.files.post>[0]
          options?: Parameters<typeof client.crm.files.post>[1]
        },
        TOnMutateResult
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

export function getCrmFilesIdQueryKey(params: Parameters<typeof client.crm.files>[0]) {
  return ['crm', '/crm/files/{id}', params] as const
}

export function getCrmFilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmFilesIdQueryKey>
  >({
    queryKey: getCrmFilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.crm.files>[0]) {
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
      const { data, error } = await client.crm.files(params).delete(body, options)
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
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmFilesIdDataQueryKey(params: Parameters<typeof client.crm.files>[0]) {
  return ['crm', '/crm/files/{id}/data', params] as const
}

export function getCrmFilesIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmFilesIdDataQueryKey>
  >({
    queryKey: getCrmFilesIdDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .files(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmFilesIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmFilesIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.files>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmFilesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.files>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmFilesIdDataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmNotesQueryKey(options?: Parameters<typeof client.crm.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes', keyArgs] as const
}

export function getCrmNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmNotesQueryKey>
  >({
    queryKey: getCrmNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.notes.post>[0]
          options?: Parameters<typeof client.crm.notes.post>[1]
        },
        TOnMutateResult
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

export function getCrmNotesIdQueryKey(params: Parameters<typeof client.crm.notes>[0]) {
  return ['crm', '/crm/notes/{id}', params] as const
}

export function getCrmNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmNotesIdQueryKey>
  >({
    queryKey: getCrmNotesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.crm.notes>[0]) {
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
      const { data, error } = await client.crm.notes(params).delete(body, options)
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
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.crm.notes>[0]) {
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
      const { data, error } = await client.crm.notes(params).patch(body, options)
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
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmPipelineDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.pipeline.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsQueryKey>
  >({
    queryKey: getCrmPipelineDetailsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipeline.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmPipelineDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.pipeline.details.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmPipelineDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmPipelineDetailsAllQueryKey() {
  return ['crm', '/crm/pipeline/details/all'] as const
}

export function getCrmPipelineDetailsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
  >({
    queryKey: getCrmPipelineDetailsAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipeline.details.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmPipelineDetailsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetailsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.crm.pipeline.details.all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.pipeline.details.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmPipelineDetailsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCrmPipelineDetailsPipelineIDQueryKey(
  params: Parameters<typeof client.crm.pipeline.details>[0],
) {
  return ['crm', '/crm/pipeline/details/{pipelineID}', params] as const
}

export function getCrmPipelineDetailsPipelineIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipeline.details>[0],
  options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
  >({
    queryKey: getCrmPipelineDetailsPipelineIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipeline
        .details(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.crm.pipeline.details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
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
      ...getCrmPipelineDetailsPipelineIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelineDetailsPipelineID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipeline.details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipeline.details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelineDetailsPipelineIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.pipeline.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelineDetailsPipelineIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmTasksQueryKey(options?: Parameters<typeof client.crm.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/tasks', keyArgs] as const
}

export function getCrmTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmTasksQueryKey>
  >({
    queryKey: getCrmTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmTasks<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasks<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.tasks.post>[0]
          options?: Parameters<typeof client.crm.tasks.post>[1]
        },
        TOnMutateResult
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

export function getCrmTasksIdQueryKey(params: Parameters<typeof client.crm.tasks>[0]) {
  return ['crm', '/crm/tasks/{id}', params] as const
}

export function getCrmTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmTasksIdQueryKey>
  >({
    queryKey: getCrmTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.crm.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.crm.tasks>[0]) {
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
      const { data, error } = await client.crm.tasks(params).delete(body, options)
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
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.crm.tasks>[0]) {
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
      const { data, error } = await client.crm.tasks(params).patch(body, options)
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
  params: Parameters<typeof client.crm.tasks>[0],
  options?: {
    mutation?: Omit<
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

export function getCrmTasktypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(options?: Parameters<typeof client.crm.tasktypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmTasktypesQueryKey>
  >({
    queryKey: getCrmTasktypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.tasktypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmTasktypes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasktypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasktypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmTasktypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmTasktypes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.tasktypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.tasktypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmTasktypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.crm.tasktypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmTasktypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getWhatsappStatisticsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
  >({
    queryKey: getWhatsappStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.whatsapp.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWhatsappStatisticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWhatsappStatisticsEvents<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.whatsapp.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWhatsappStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.whatsapp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWhatsappStatisticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmtpBlockedContactsQueryKey(
  options?: Parameters<typeof client.smtp.blockedContacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/blockedContacts', keyArgs] as const
}

export function getSmtpBlockedContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.blockedContacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpBlockedContactsQueryKey>
  >({
    queryKey: getSmtpBlockedContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.blockedContacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedContacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpBlockedContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpBlockedContacts<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.blockedContacts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedContacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpBlockedContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.smtp.blockedContacts>[0]) {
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
      const { data, error } = await client.smtp.blockedContacts(params).delete(body, options)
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
  params: Parameters<typeof client.smtp.blockedContacts>[0],
  options?: {
    mutation?: Omit<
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

export function getSmtpBlockedDomainsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.blockedDomains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpBlockedDomainsQueryKey>
  >({
    queryKey: getSmtpBlockedDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.blockedDomains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedDomains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpBlockedDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpBlockedDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.blockedDomains.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpBlockedDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.blockedDomains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpBlockedDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.smtp.blockedDomains>[0]) {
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
      const { data, error } = await client.smtp.blockedDomains(params).delete(body, options)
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
  params: Parameters<typeof client.smtp.blockedDomains>[0],
  options?: {
    mutation?: Omit<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.email.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.smtp.email.post>[0]
          options?: Parameters<typeof client.smtp.email.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.smtp.email>[0]) {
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
      const { data, error } = await client.smtp.email(params).delete(body, options)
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
  params: Parameters<typeof client.smtp.email>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emailStatus/{identifier}', params, keyArgs] as const
}

export function getSmtpEmailStatusIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
  >({
    queryKey: getSmtpEmailStatusIdentifierQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp
        .emailStatus(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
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
      ...getSmtpEmailStatusIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpEmailStatusIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emailStatus>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.emailStatus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailStatusIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.emailStatus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmtpEmailStatusIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSmtpEmailsQueryKey(options?: Parameters<typeof client.smtp.emails.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/emails', keyArgs] as const
}

export function getSmtpEmailsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.emails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpEmailsQueryKey>
  >({
    queryKey: getSmtpEmailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.emails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmtpEmails<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpEmails<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.emails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.emails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.emails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpEmailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmtpEmailsUuidQueryKey(params: Parameters<typeof client.smtp.emails>[0]) {
  return ['smtp', '/smtp/emails/{uuid}', params] as const
}

export function getSmtpEmailsUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emails>[0],
  options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpEmailsUuidQueryKey>
  >({
    queryKey: getSmtpEmailsUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.smtp.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpEmailsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpEmailsUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpEmailsUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpEmailsUuidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.smtp.log>[0]) {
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
      const { data, error } = await client.smtp.log(params).delete(body, options)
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
  params: Parameters<typeof client.smtp.log>[0],
  options?: {
    mutation?: Omit<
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

export function getSmtpStatisticsAggregatedReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
  >({
    queryKey: getSmtpStatisticsAggregatedReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.statistics.aggregatedReport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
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
      ...getSmtpStatisticsAggregatedReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsAggregatedReport<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.aggregatedReport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsAggregatedReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.aggregatedReport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmtpStatisticsAggregatedReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getSmtpStatisticsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.statistics.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsEventsQueryKey>
  >({
    queryKey: getSmtpStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpStatisticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpStatisticsEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmtpStatisticsReportsQueryKey(
  options?: Parameters<typeof client.smtp.statistics.reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['smtp', '/smtp/statistics/reports', keyArgs] as const
}

export function getSmtpStatisticsReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.statistics.reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpStatisticsReportsQueryKey>
  >({
    queryKey: getSmtpStatisticsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.statistics.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpStatisticsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpStatisticsReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.smtp.statistics.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpStatisticsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.statistics.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpStatisticsReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getSmtpTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.smtp.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpTemplatesQueryKey>
  >({
    queryKey: getSmtpTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSmtpTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmtpTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSmtpTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.smtp.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.smtp.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmtpTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.smtp.templates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.smtp.templates.post>[0]
          options?: Parameters<typeof client.smtp.templates.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.smtp.templates>[0],
) {
  return ['smtp', '/smtp/templates/{templateId}', params] as const
}

export function getSmtpTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
  >({
    queryKey: getSmtpTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.smtp
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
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
      ...getSmtpTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSmtpTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.smtp.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSmtpTemplatesTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.smtp.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSmtpTemplatesTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.smtp.templates>[0]) {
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
      const { data, error } = await client.smtp.templates(params).put(body, options)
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
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smtp.templates>[0]) {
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
      const { data, error } = await client.smtp.templates(params).delete(body, options)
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
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.smtp.templates>[0]) {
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
      const { data, error } = await client.smtp.templates(params).sendTest.post(body, options)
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
  params: Parameters<typeof client.smtp.templates>[0],
  options?: {
    mutation?: Omit<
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

export function getTransactionalSMSStatisticsAggregatedReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsAggregatedReportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactionalSMS.statistics.aggregatedReport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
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
      ...getTransactionalSMSStatisticsAggregatedReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsAggregatedReport<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.aggregatedReport.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsAggregatedReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.aggregatedReport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionalSMSStatisticsAggregatedReportQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getTransactionalSMSStatisticsEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactionalSMS.statistics.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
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
      ...getTransactionalSMSStatisticsEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsEvents<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.events.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionalSMSStatisticsEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getTransactionalSMSStatisticsReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
  >({
    queryKey: getTransactionalSMSStatisticsReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactionalSMS.statistics.reports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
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
      ...getTransactionalSMSStatisticsReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSStatisticsReports<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.statistics.reports.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSStatisticsReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.statistics.reports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionalSMSStatisticsReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getTransactionalSMSTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.transactionalSMS.templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
  >({
    queryKey: getTransactionalSMSTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transactionalSMS.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionalSMSTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransactionalSMSTemplates<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.transactionalSMS.templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionalSMSTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transactionalSMS.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionalSMSTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
