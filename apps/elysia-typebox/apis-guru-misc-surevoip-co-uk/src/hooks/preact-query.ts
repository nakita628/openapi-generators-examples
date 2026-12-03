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

export function getAnnouncementsKey() {
  return ['announcements'] as const
}

export function getAreacodesKey() {
  return ['areacodes'] as const
}

export function getBillingKey() {
  return ['billing'] as const
}

export function getCallsKey() {
  return ['calls'] as const
}

export function getChargesKey() {
  return ['charges'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getCustomersKey() {
  return ['customers'] as const
}

export function getFaxesKey() {
  return ['faxes'] as const
}

export function getHostedKey() {
  return ['hosted'] as const
}

export function getIpAddressKey() {
  return ['ip-address'] as const
}

export function getMobileKey() {
  return ['mobile'] as const
}

export function getNumbersKey() {
  return ['numbers'] as const
}

export function getPartnersKey() {
  return ['partners'] as const
}

export function getPortingKey() {
  return ['porting'] as const
}

export function getServiceStatusKey() {
  return ['service-status'] as const
}

export function getSipKey() {
  return ['sip'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getSupportKey() {
  return ['support'] as const
}

export function getTopupsKey() {
  return ['topups'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAnnouncementsQueryKey() {
  return ['announcements', '/announcements'] as const
}

export function getAnnouncementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.get>>['error'], null>,
>(options?: Parameters<typeof client.announcements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnnouncementsQueryKey>
  >({
    queryKey: getAnnouncementsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.announcements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAnnouncements<
  TData = Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAnnouncements<
  TData = Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.announcements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAnnouncementsMutationKey() {
  return ['announcements', '/announcements', 'POST'] as const
}

export function getPostAnnouncementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.announcements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.announcements.post>[0]
      options?: Parameters<typeof client.announcements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnouncementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.announcements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnouncements<
  TError = Exclude<Awaited<ReturnType<typeof client.announcements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.announcements.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.announcements.post>[0]
          options?: Parameters<typeof client.announcements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnnouncementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAreacodesQueryKey() {
  return ['areacodes', '/areacodes'] as const
}

export function getAreacodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areacodes.get>>['error'], null>,
>(options?: Parameters<typeof client.areacodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAreacodesQueryKey>
  >({
    queryKey: getAreacodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.areacodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAreacodes<
  TData = Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areacodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAreacodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.areacodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAreacodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAreacodes<
  TData = Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.areacodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.areacodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAreacodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.areacodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAreacodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillingQueryKey() {
  return ['billing', '/billing'] as const
}

export function getBillingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(options?: Parameters<typeof client.billing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingQueryKey>
  >({
    queryKey: getBillingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.billing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBilling<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBilling<
  TData = Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.billing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.billing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBillingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.billing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCallsQueryKey(options?: Parameters<typeof client.calls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls', '/calls', keyArgs] as const
}

export function getCallsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(options?: Parameters<typeof client.calls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallsQueryKey>
  >({
    queryKey: getCallsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calls.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCallsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCalls<
  TData = Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.calls.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.calls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.calls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCallsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallsMutationKey() {
  return ['calls', '/calls', 'POST'] as const
}

export function getPostCallsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calls.post>[0]
      options?: Parameters<typeof client.calls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalls<
  TError = Exclude<Awaited<ReturnType<typeof client.calls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.calls.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.calls.post>[0]
          options?: Parameters<typeof client.calls.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChargesQueryKey() {
  return ['charges', '/charges'] as const
}

export function getChargesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charges.get>>['error'], null>,
>(options?: Parameters<typeof client.charges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChargesQueryKey>
  >({
    queryKey: getChargesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.charges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCharges<
  TData = Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.charges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChargesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCharges<
  TData = Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChargesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.charges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChargesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChargesMutationKey() {
  return ['charges', '/charges', 'POST'] as const
}

export function getPostChargesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.charges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.charges.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.charges.post>[0]
      options?: Parameters<typeof client.charges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChargesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.charges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCharges<
  TError = Exclude<Awaited<ReturnType<typeof client.charges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.charges.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.charges.post>[0]
          options?: Parameters<typeof client.charges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChargesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsQueryKey() {
  return ['contacts', '/contacts'] as const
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
    queryKey: getContactsQueryKey(),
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

export function getCustomersQueryKey() {
  return ['customers', '/customers'] as const
}

export function getCustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersQueryKey>
  >({
    queryKey: getCustomersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomers<
  TData = Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomersAccountQueryKey(params: Parameters<typeof client.customers>[0]) {
  return ['customers', '/customers/{account}', params] as const
}

export function getCustomersAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersAccountQueryKey>
  >({
    queryKey: getCustomersAccountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomersAccountQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomersAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomersAccountQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCustomersAccountAnnouncementsQueryKey(
  params: Parameters<typeof client.customers>[0],
) {
  return ['customers', '/customers/{account}/announcements', params] as const
}

export function getCustomersAccountAnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: Parameters<ReturnType<typeof client.customers>['announcements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersAccountAnnouncementsQueryKey>
  >({
    queryKey: getCustomersAccountAnnouncementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .announcements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersAccountAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersAccountAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersAccountAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customers>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customers>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersAccountAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomersAccountAnnouncementsAnnouncementIdQueryKey(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
) {
  return [
    'customers',
    '/customers/{account}/announcements/{announcement_id}',
    params,
    params2,
  ] as const
}

export function getCustomersAccountAnnouncementsAnnouncementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomersAccountAnnouncementsAnnouncementIdQueryKey>
  >({
    queryKey: getCustomersAccountAnnouncementsAnnouncementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customers(params)
        .announcements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomersAccountAnnouncementsAnnouncementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountAnnouncementsAnnouncementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomersAccountAnnouncementsAnnouncementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomersAccountAnnouncementsAnnouncementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomersAccountAnnouncementsAnnouncementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.customers>['announcements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomersAccountAnnouncementsAnnouncementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCustomersAccountAnnouncementsAnnouncementIdMutationKey() {
  return ['customers', '/customers/{account}/announcements/{announcement_id}', 'DELETE'] as const
}

export function getDeleteCustomersAccountAnnouncementsAnnouncementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomersAccountAnnouncementsAnnouncementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .customers(params)
        .announcements(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomersAccountAnnouncementsAnnouncementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.customers>[0],
  params2: Parameters<ReturnType<typeof client.customers>['announcements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.customers>['announcements']>['delete']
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
  const mutationDefaults = getDeleteCustomersAccountAnnouncementsAnnouncementIdMutationOptions<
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

export function getFaxesQueryKey() {
  return ['faxes', '/faxes'] as const
}

export function getFaxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(options?: Parameters<typeof client.faxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaxesQueryKey>
  >({
    queryKey: getFaxesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.faxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaxes<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaxes<
  TData = Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.faxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.faxes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.faxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaxesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHostedQueryKey() {
  return ['hosted', '/hosted'] as const
}

export function getHostedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hosted.get>>['error'], null>,
>(options?: Parameters<typeof client.hosted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHostedQueryKey>
  >({
    queryKey: getHostedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hosted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHosted<
  TData = Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hosted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHostedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hosted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHostedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHosted<
  TData = Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hosted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hosted.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHostedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hosted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHostedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpAddressQueryKey() {
  return ['ip-address', '/ip-address'] as const
}

export function getIpAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-address']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['ip-address']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ip-address']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpAddressQueryKey>
  >({
    queryKey: getIpAddressQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip-address'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIpAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-address']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-address']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip-address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpAddress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['ip-address']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip-address']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ip-address']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip-address']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMobileQueryKey() {
  return ['mobile', '/mobile'] as const
}

export function getMobileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile.get>>['error'], null>,
>(options?: Parameters<typeof client.mobile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMobileQueryKey>
  >({
    queryKey: getMobileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mobile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMobile<
  TData = Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMobileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMobileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMobile<
  TData = Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mobile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mobile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMobileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mobile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMobileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersQueryKey() {
  return ['numbers', '/numbers'] as const
}

export function getNumbersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersQueryKey>
  >({
    queryKey: getNumbersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbers<
  TData = Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNumbersAreacodesQueryKey() {
  return ['numbers', '/numbers/areacodes'] as const
}

export function getNumbersAreacodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.areacodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.areacodes.get>>['error'], null>,
>(options?: Parameters<typeof client.numbers.areacodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.numbers.areacodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNumbersAreacodesQueryKey>
  >({
    queryKey: getNumbersAreacodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.numbers.areacodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNumbersAreacodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.areacodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.areacodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.areacodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersAreacodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.areacodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNumbersAreacodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNumbersAreacodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.numbers.areacodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.numbers.areacodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.numbers.areacodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNumbersAreacodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.numbers.areacodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNumbersAreacodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPartnersQueryKey() {
  return ['partners', '/partners'] as const
}

export function getPartnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(options?: Parameters<typeof client.partners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPartnersQueryKey>
  >({
    queryKey: getPartnersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.partners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePartners<
  TData = Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.partners.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.partners.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.partners.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortingQueryKey() {
  return ['porting', '/porting'] as const
}

export function getPortingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting.get>>['error'], null>,
>(options?: Parameters<typeof client.porting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortingQueryKey>
  >({
    queryKey: getPortingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.porting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePorting<
  TData = Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePorting<
  TData = Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.porting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.porting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPortingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.porting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServiceStatusQueryKey() {
  return ['service-status', '/service-status'] as const
}

export function getServiceStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-status']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-status']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['service-status']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceStatusQueryKey>
  >({
    queryKey: getServiceStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-status'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-status']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-status']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSipQueryKey() {
  return ['sip', '/sip'] as const
}

export function getSipQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip.get>>['error'], null>,
>(options?: Parameters<typeof client.sip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSipQueryKey>
  >({
    queryKey: getSipQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSip<
  TData = Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSip<
  TData = Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sip.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSipQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSipQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSmsQueryKey() {
  return ['sms', '/sms'] as const
}

export function getSmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(options?: Parameters<typeof client.sms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmsQueryKey>
  >({
    queryKey: getSmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSms<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSms<
  TData = Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSupportEchoMutationKey() {
  return ['support', '/support/echo', 'POST'] as const
}

export function getPostSupportEchoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.support.echo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.support.echo.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.support.echo.post>[0]
      options?: Parameters<typeof client.support.echo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSupportEchoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.support.echo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSupportEcho<
  TError = Exclude<Awaited<ReturnType<typeof client.support.echo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.support.echo.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.support.echo.post>[0]
          options?: Parameters<typeof client.support.echo.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSupportEchoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTopupsQueryKey() {
  return ['topups', '/topups'] as const
}

export function getTopupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topups.get>>['error'], null>,
>(options?: Parameters<typeof client.topups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopupsQueryKey>
  >({
    queryKey: getTopupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.topups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTopups<
  TData = Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopups<
  TData = Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
