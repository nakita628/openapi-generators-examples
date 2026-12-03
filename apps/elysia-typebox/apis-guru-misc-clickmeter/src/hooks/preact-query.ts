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

export function getAggregatedKey() {
  return ['aggregated'] as const
}

export function getClickstreamKey() {
  return ['clickstream'] as const
}

export function getConversionsKey() {
  return ['conversions'] as const
}

export function getDatapointsKey() {
  return ['datapoints'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHitsKey() {
  return ['hits'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getRetargetingKey() {
  return ['retargeting'] as const
}

export function getTagsKey() {
  return ['tags'] as const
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.post>[0]
          options?: Parameters<typeof client.account.post>[1]
        },
        TOnMutateResult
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

export function getAccountDomainwhitelistQueryKey(
  options?: Parameters<typeof client.account.domainwhitelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/domainwhitelist', keyArgs] as const
}

export function getAccountDomainwhitelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.get>>['error'], null>,
>(options?: Parameters<typeof client.account.domainwhitelist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountDomainwhitelistQueryKey>
  >({
    queryKey: getAccountDomainwhitelistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.domainwhitelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountDomainwhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDomainwhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.domainwhitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountDomainwhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountDomainwhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountDomainwhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.domainwhitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountDomainwhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountDomainwhitelistMutationKey() {
  return ['account', '/account/domainwhitelist', 'POST'] as const
}

export function getPostAccountDomainwhitelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.domainwhitelist.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.domainwhitelist.post>[0]
      options?: Parameters<typeof client.account.domainwhitelist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDomainwhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.domainwhitelist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountDomainwhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.account.domainwhitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.domainwhitelist.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.domainwhitelist.post>[0]
          options?: Parameters<typeof client.account.domainwhitelist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountDomainwhitelistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountDomainwhitelistWhitelistIdMutationKey() {
  return ['account', '/account/domainwhitelist/{whitelistId}', 'DELETE'] as const
}

export function getDeleteAccountDomainwhitelistWhitelistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.domainwhitelist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountDomainwhitelistWhitelistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.domainwhitelist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountDomainwhitelistWhitelistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.domainwhitelist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.domainwhitelist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.domainwhitelist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountDomainwhitelistWhitelistIdMutationOptions<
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

export function getAccountGuestsQueryKey(
  options?: Parameters<typeof client.account.guests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests', keyArgs] as const
}

export function getAccountGuestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(options?: Parameters<typeof client.account.guests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsQueryKey>
  >({
    queryKey: getAccountGuestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.guests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGuests<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountGuestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountGuests<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountGuestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountGuestsMutationKey() {
  return ['account', '/account/guests', 'POST'] as const
}

export function getPostAccountGuestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.guests.post>[0]
      options?: Parameters<typeof client.account.guests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountGuests<
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.guests.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.guests.post>[0]
          options?: Parameters<typeof client.account.guests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountGuestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountGuestsCountQueryKey(
  options?: Parameters<typeof client.account.guests.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/count', keyArgs] as const
}

export function getAccountGuestsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.guests.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.count.get>>['error'], null>,
>(options?: Parameters<typeof client.account.guests.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.guests.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsCountQueryKey>
  >({
    queryKey: getAccountGuestsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.guests.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGuestsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.guests.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.guests.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountGuestsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountGuestsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.guests.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.guests.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountGuestsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountGuestsGuestIdQueryKey(
  params: Parameters<typeof client.account.guests>[0],
) {
  return ['account', '/account/guests/{guestId}', params] as const
}

export function getAccountGuestsGuestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGuestsGuestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountGuestsGuestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountGuestsGuestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountGuestsGuestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountGuestsGuestIdMutationKey() {
  return ['account', '/account/guests/{guestId}', 'POST'] as const
}

export function getPostAccountGuestsGuestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.guests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.guests>['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.guests>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsGuestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountGuestsGuestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.guests>['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.guests>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountGuestsGuestIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAccountGuestsGuestIdMutationKey() {
  return ['account', '/account/guests/{guestId}', 'DELETE'] as const
}

export function getDeleteAccountGuestsGuestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.guests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.guests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.guests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountGuestsGuestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.guests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountGuestsGuestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.guests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.guests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountGuestsGuestIdMutationOptions<TError, TOnMutateResult>(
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

export function getAccountGuestsGuestIdPermissionsQueryKey(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/{guestId}/permissions', params, keyArgs] as const
}

export function getAccountGuestsGuestIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGuestsGuestIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountGuestsGuestIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountGuestsGuestIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountGuestsGuestIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAccountGuestsGuestIdPermissionsCountQueryKey(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/{guestId}/permissions/count', params, keyArgs] as const
}

export function getAccountGuestsGuestIdPermissionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
  >({
    queryKey: getAccountGuestsGuestIdPermissionsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .guests(params)
        .permissions.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountGuestsGuestIdPermissionsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountGuestsGuestIdPermissionsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountGuestsGuestIdPermissionsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.guests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountGuestsGuestIdPermissionsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAccountGuestsGuestIdTypePermissionsPatchMutationKey() {
  return ['account', '/account/guests/{guestId}/{type}/permissions/patch', 'PUT'] as const
}

export function getPutAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountGuestsGuestIdTypePermissionsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .guests(params)(params2)
        .permissions.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountGuestsGuestIdTypePermissionsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['put']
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
  const mutationDefaults = getPutAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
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

export function getPostAccountGuestsGuestIdTypePermissionsPatchMutationKey() {
  return ['account', '/account/guests/{guestId}/{type}/permissions/patch', 'POST'] as const
}

export function getPostAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountGuestsGuestIdTypePermissionsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account
        .guests(params)(params2)
        .permissions.patch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountGuestsGuestIdTypePermissionsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.guests>[0],
  params2: Parameters<ReturnType<typeof client.account.guests>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.account.guests>>['permissions']['patch']['post']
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
  const mutationDefaults = getPostAccountGuestsGuestIdTypePermissionsPatchMutationOptions<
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

export function getAccountIpblacklistQueryKey(
  options?: Parameters<typeof client.account.ipblacklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/ipblacklist', keyArgs] as const
}

export function getAccountIpblacklistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.get>>['error'], null>,
>(options?: Parameters<typeof client.account.ipblacklist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.ipblacklist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIpblacklistQueryKey>
  >({
    queryKey: getAccountIpblacklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.ipblacklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIpblacklist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIpblacklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.ipblacklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountIpblacklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountIpblacklist<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIpblacklistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.ipblacklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountIpblacklistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountIpblacklistMutationKey() {
  return ['account', '/account/ipblacklist', 'POST'] as const
}

export function getPostAccountIpblacklistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.ipblacklist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.ipblacklist.post>[0]
      options?: Parameters<typeof client.account.ipblacklist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountIpblacklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.ipblacklist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountIpblacklist<
  TError = Exclude<Awaited<ReturnType<typeof client.account.ipblacklist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.ipblacklist.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.ipblacklist.post>[0]
          options?: Parameters<typeof client.account.ipblacklist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountIpblacklistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountIpblacklistBlacklistIdMutationKey() {
  return ['account', '/account/ipblacklist/{blacklistId}', 'DELETE'] as const
}

export function getDeleteAccountIpblacklistBlacklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.ipblacklist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIpblacklistBlacklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.ipblacklist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIpblacklistBlacklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.ipblacklist>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.ipblacklist>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.ipblacklist>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountIpblacklistBlacklistIdMutationOptions<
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

export function getAccountPlanQueryKey() {
  return ['account', '/account/plan'] as const
}

export function getAccountPlanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.account.plan.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountPlanQueryKey>
  >({
    queryKey: getAccountPlanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountPlan<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountPlan<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountPlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAggregatedQueryKey(options: Parameters<typeof client.aggregated.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated', keyArgs] as const
}

export function getAggregatedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedQueryKey>
  >({
    queryKey: getAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAggregated<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAggregated<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAggregatedListQueryKey(
  options: Parameters<typeof client.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/list', keyArgs] as const
}

export function getAggregatedListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedListQueryKey>
  >({
    queryKey: getAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAggregatedList<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAggregatedList<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAggregatedSummaryConversionsQueryKey(
  options: Parameters<typeof client.aggregated.summary.conversions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/conversions', keyArgs] as const
}

export function getAggregatedSummaryConversionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.aggregated.summary.conversions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
  >({
    queryKey: getAggregatedSummaryConversionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.conversions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAggregatedSummaryConversions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.conversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAggregatedSummaryConversionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAggregatedSummaryConversions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.conversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAggregatedSummaryConversionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAggregatedSummaryDatapointsQueryKey(
  options: Parameters<typeof client.aggregated.summary.datapoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/datapoints', keyArgs] as const
}

export function getAggregatedSummaryDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.aggregated.summary.datapoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
  >({
    queryKey: getAggregatedSummaryDatapointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.datapoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAggregatedSummaryDatapoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.datapoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAggregatedSummaryDatapointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAggregatedSummaryDatapoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.datapoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAggregatedSummaryDatapointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAggregatedSummaryGroupsQueryKey(
  options: Parameters<typeof client.aggregated.summary.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/groups', keyArgs] as const
}

export function getAggregatedSummaryGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>['error'], null>,
>(options: Parameters<typeof client.aggregated.summary.groups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
  >({
    queryKey: getAggregatedSummaryGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aggregated.summary.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAggregatedSummaryGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAggregatedSummaryGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAggregatedSummaryGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAggregatedSummaryGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClickstreamQueryKey(options?: Parameters<typeof client.clickstream.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clickstream', '/clickstream', keyArgs] as const
}

export function getClickstreamQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(options?: Parameters<typeof client.clickstream.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClickstreamQueryKey>
  >({
    queryKey: getClickstreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clickstream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClickstream<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClickstreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clickstream.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClickstreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClickstream<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClickstreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clickstream.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClickstreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConversionsQueryKey(options?: Parameters<typeof client.conversions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions', keyArgs] as const
}

export function getConversionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(options?: Parameters<typeof client.conversions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsQueryKey>
  >({
    queryKey: getConversionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversionsMutationKey() {
  return ['conversions', '/conversions', 'POST'] as const
}

export function getPostConversionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversions.post>[0]
      options?: Parameters<typeof client.conversions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conversions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conversions.post>[0]
          options?: Parameters<typeof client.conversions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversionsAggregatedListQueryKey(
  options: Parameters<typeof client.conversions.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/aggregated/list', keyArgs] as const
}

export function getConversionsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.conversions.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsAggregatedListQueryKey>
  >({
    queryKey: getConversionsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversions.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConversionsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversionsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversions.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConversionsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConversionsCountQueryKey(
  options?: Parameters<typeof client.conversions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/count', keyArgs] as const
}

export function getConversionsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.count.get>>['error'], null>,
>(options?: Parameters<typeof client.conversions.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.conversions.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsCountQueryKey>
  >({
    queryKey: getConversionsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.conversions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversions.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversionsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.conversions.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.conversions.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversionsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConversionsConversionIdQueryKey(
  params: Parameters<typeof client.conversions>[0],
) {
  return ['conversions', '/conversions/{conversionId}', params] as const
}

export function getConversionsConversionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdQueryKey>
  >({
    queryKey: getConversionsConversionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversionsConversionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConversionsConversionIdMutationKey() {
  return ['conversions', '/conversions/{conversionId}', 'POST'] as const
}

export function getPostConversionsConversionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversionsConversionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversionsConversionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.conversions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversionsConversionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConversionsConversionIdMutationKey() {
  return ['conversions', '/conversions/{conversionId}', 'DELETE'] as const
}

export function getDeleteConversionsConversionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.conversions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConversionsConversionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConversionsConversionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.conversions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.conversions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConversionsConversionIdMutationOptions<TError, TOnMutateResult>(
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

export function getConversionsConversionIdAggregatedQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/aggregated', params, keyArgs] as const
}

export function getConversionsConversionIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
  >({
    queryKey: getConversionsConversionIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConversionsConversionIdAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversionsConversionIdAggregatedListQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/aggregated/list', params, keyArgs] as const
}

export function getConversionsConversionIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
  >({
    queryKey: getConversionsConversionIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConversionsConversionIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConversionsConversionIdDatapointsQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/datapoints', params, keyArgs] as const
}

export function getConversionsConversionIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
  >({
    queryKey: getConversionsConversionIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversionsConversionIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversionsConversionIdDatapointsBatchPatchMutationKey() {
  return ['conversions', '/conversions/{conversionId}/datapoints/batch/patch', 'PUT'] as const
}

export function getPutConversionsConversionIdDatapointsBatchPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdDatapointsBatchPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.batch.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversionsConversionIdDatapointsBatchPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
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
  const mutationDefaults = getPutConversionsConversionIdDatapointsBatchPatchMutationOptions<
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

export function getConversionsConversionIdDatapointsCountQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/datapoints/count', params, keyArgs] as const
}

export function getConversionsConversionIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
  >({
    queryKey: getConversionsConversionIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConversionsConversionIdDatapointsCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdDatapointsCountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversionsConversionIdDatapointsPatchMutationKey() {
  return ['conversions', '/conversions/{conversionId}/datapoints/patch', 'PUT'] as const
}

export function getPutConversionsConversionIdDatapointsPatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdDatapointsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).datapoints.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversionsConversionIdDatapointsPatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.conversions>['datapoints']['patch']['put']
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
  const mutationDefaults = getPutConversionsConversionIdDatapointsPatchMutationOptions<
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

export function getConversionsConversionIdHitsQueryKey(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/hits', params, keyArgs] as const
}

export function getConversionsConversionIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversionsConversionIdHitsQueryKey>
  >({
    queryKey: getConversionsConversionIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .conversions(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConversionsConversionIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getConversionsConversionIdHitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConversionsConversionIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.conversions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversionsConversionIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getConversionsConversionIdHitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConversionsConversionIdNotesMutationKey() {
  return ['conversions', '/conversions/{conversionId}/notes', 'PUT'] as const
}

export function getPutConversionsConversionIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.conversions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConversionsConversionIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversions(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConversionsConversionIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.conversions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.conversions>['notes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.conversions>['notes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConversionsConversionIdNotesMutationOptions<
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

export function getDatapointsQueryKey(options?: Parameters<typeof client.datapoints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints', keyArgs] as const
}

export function getDatapointsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(options?: Parameters<typeof client.datapoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsQueryKey>
  >({
    queryKey: getDatapointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatapoints<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatapointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapoints<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatapointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatapointsMutationKey() {
  return ['datapoints', '/datapoints', 'POST'] as const
}

export function getPostDatapointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.post>[0]
      options?: Parameters<typeof client.datapoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatapoints<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datapoints.post>[0]
          options?: Parameters<typeof client.datapoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatapointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatapointsAggregatedQueryKey(
  options: Parameters<typeof client.datapoints.aggregated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/aggregated', keyArgs] as const
}

export function getDatapointsAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.datapoints.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsAggregatedQueryKey>
  >({
    queryKey: getDatapointsAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDatapointsAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapointsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDatapointsAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatapointsAggregatedListQueryKey(
  options: Parameters<typeof client.datapoints.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/aggregated/list', keyArgs] as const
}

export function getDatapointsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.datapoints.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsAggregatedListQueryKey>
  >({
    queryKey: getDatapointsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDatapointsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapointsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDatapointsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'PUT'] as const
}

export function getPutDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.put>[0]
      options?: Parameters<typeof client.datapoints.batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.batch.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datapoints.batch.put>[0]
          options?: Parameters<typeof client.datapoints.batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatapointsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'POST'] as const
}

export function getPostDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.post>[0]
      options?: Parameters<typeof client.datapoints.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datapoints.batch.post>[0]
          options?: Parameters<typeof client.datapoints.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatapointsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatapointsBatchMutationKey() {
  return ['datapoints', '/datapoints/batch', 'DELETE'] as const
}

export function getDeleteDatapointsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.batch.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datapoints.batch.delete>[0]
      options?: Parameters<typeof client.datapoints.batch.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatapointsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatapointsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.batch.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.datapoints.batch.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.datapoints.batch.delete>[0]
          options?: Parameters<typeof client.datapoints.batch.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatapointsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatapointsCountQueryKey(
  options?: Parameters<typeof client.datapoints.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/count', keyArgs] as const
}

export function getDatapointsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(options?: Parameters<typeof client.datapoints.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsCountQueryKey>
  >({
    queryKey: getDatapointsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datapoints.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsCount<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatapointsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapointsCount<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatapointsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatapointsIdQueryKey(params: Parameters<typeof client.datapoints>[0]) {
  return ['datapoints', '/datapoints/{id}', params] as const
}

export function getDatapointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdQueryKey>
  >({
    queryKey: getDatapointsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatapointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatapointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatapointsIdMutationKey() {
  return ['datapoints', '/datapoints/{id}', 'POST'] as const
}

export function getPostDatapointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datapoints>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatapointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatapointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datapoints>['post']>[0]
          options?: Parameters<ReturnType<typeof client.datapoints>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatapointsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatapointsIdMutationKey() {
  return ['datapoints', '/datapoints/{id}', 'DELETE'] as const
}

export function getDeleteDatapointsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datapoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatapointsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatapointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datapoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.datapoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatapointsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatapointsIdAggregatedQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated', params, keyArgs] as const
}

export function getDatapointsIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdAggregatedQueryKey>
  >({
    queryKey: getDatapointsIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDatapointsIdAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatapointsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDatapointsIdAggregatedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDatapointsIdAggregatedListQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated/list', params, keyArgs] as const
}

export function getDatapointsIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
  >({
    queryKey: getDatapointsIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDatapointsIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatapointsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDatapointsIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatapointsIdFavouriteMutationKey() {
  return ['datapoints', '/datapoints/{id}/favourite', 'PUT'] as const
}

export function getPutDatapointsIdFavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsIdFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatapointsIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['favourite']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[0]
          options?: Parameters<ReturnType<typeof client.datapoints>['favourite']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatapointsIdFavouriteMutationOptions<TError, TOnMutateResult>(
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

export function getDatapointsIdHitsQueryKey(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/hits', params, keyArgs] as const
}

export function getDatapointsIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatapointsIdHitsQueryKey>
  >({
    queryKey: getDatapointsIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datapoints(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatapointsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDatapointsIdHitsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatapointsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datapoints>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatapointsIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDatapointsIdHitsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDatapointsIdNotesMutationKey() {
  return ['datapoints', '/datapoints/{id}/notes', 'PUT'] as const
}

export function getPutDatapointsIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datapoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatapointsIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datapoints(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatapointsIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datapoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datapoints>['notes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.datapoints>['notes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatapointsIdNotesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDomainsMutationKey() {
  return ['domains', '/domains', 'POST'] as const
}

export function getPostDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.post>[0]
      options?: Parameters<typeof client.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.domains.post>[0]
          options?: Parameters<typeof client.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsCountQueryKey(options?: Parameters<typeof client.domains.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/count', keyArgs] as const
}

export function getDomainsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsCountQueryKey>
  >({
    queryKey: getDomainsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsCount<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsCount<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsIdQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{id}', params] as const
}

export function getDomainsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsIdQueryKey>
  >({
    queryKey: getDomainsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDomainsIdMutationKey() {
  return ['domains', '/domains/{id}', 'POST'] as const
}

export function getPostDomainsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.domains>['post']>[0]
          options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDomainsIdMutationKey() {
  return ['domains', '/domains/{id}', 'DELETE'] as const
}

export function getDeleteDomainsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsAggregatedQueryKey(
  options: Parameters<typeof client.groups.aggregated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/aggregated', keyArgs] as const
}

export function getGroupsAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.get>>['error'], null>,
>(options: Parameters<typeof client.groups.aggregated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.aggregated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsAggregatedQueryKey>
  >({
    queryKey: getGroupsAggregatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.aggregated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGroupsAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsAggregated<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.aggregated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGroupsAggregatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsAggregatedListQueryKey(
  options: Parameters<typeof client.groups.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/aggregated/list', keyArgs] as const
}

export function getGroupsAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>['error'], null>,
>(options: Parameters<typeof client.groups.aggregated.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsAggregatedListQueryKey>
  >({
    queryKey: getGroupsAggregatedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGroupsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsAggregatedList<
  TData = Extract<
    Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.aggregated.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGroupsAggregatedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsCountQueryKey(options?: Parameters<typeof client.groups.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/count', keyArgs] as const
}

export function getGroupsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsCountQueryKey>
  >({
    queryKey: getGroupsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsCount<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsCount<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{id}', params] as const
}

export function getGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdQueryKey>
  >({
    queryKey: getGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'POST'] as const
}

export function getPostGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function getDeleteGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsIdAggregatedQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated', params, keyArgs] as const
}

export function getGroupsIdAggregatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedQueryKey>
  >({
    queryKey: getGroupsIdAggregatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGroupsIdAggregatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsIdAggregated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGroupsIdAggregatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsIdAggregatedListQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/list', params, keyArgs] as const
}

export function getGroupsIdAggregatedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedListQueryKey>
  >({
    queryKey: getGroupsIdAggregatedListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGroupsIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsIdAggregatedList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGroupsIdAggregatedListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupsIdAggregatedSummaryQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/summary', params, keyArgs] as const
}

export function getGroupsIdAggregatedSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
  >({
    queryKey: getGroupsIdAggregatedSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .aggregated.summary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdAggregatedSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getGroupsIdAggregatedSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsIdAggregatedSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getGroupsIdAggregatedSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGroupsIdDatapointsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints', params, keyArgs] as const
}

export function getGroupsIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdDatapointsQueryKey>
  >({
    queryKey: getGroupsIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsIdDatapointsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsIdDatapointsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsIdDatapointsMutationKey() {
  return ['groups', '/groups/{id}/datapoints', 'POST'] as const
}

export function getPostGroupsIdDatapointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsIdDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).datapoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsIdDatapoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['datapoints']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsIdDatapointsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsIdDatapointsCountQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints/count', params, keyArgs] as const
}

export function getGroupsIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
  >({
    queryKey: getGroupsIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsIdFavouriteMutationKey() {
  return ['groups', '/groups/{id}/favourite', 'PUT'] as const
}

export function getPutGroupsIdFavouriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdFavouriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).favourite.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsIdFavourite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['favourite']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['favourite']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsIdFavouriteMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsIdHitsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/hits', params, keyArgs] as const
}

export function getGroupsIdHitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdHitsQueryKey>
  >({
    queryKey: getGroupsIdHitsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGroupsIdHitsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsIdHits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsIdHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGroupsIdHitsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGroupsIdNotesMutationKey() {
  return ['groups', '/groups/{id}/notes', 'PUT'] as const
}

export function getPutGroupsIdNotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['notes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['notes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).notes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['notes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['notes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['notes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsIdNotesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHitsQueryKey(options: Parameters<typeof client.hits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hits', '/hits', keyArgs] as const
}

export function getHitsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(options: Parameters<typeof client.hits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHitsQueryKey>
  >({
    queryKey: getHitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHits<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHits<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMePlanQueryKey() {
  return ['me', '/me/plan'] as const
}

export function getMePlanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(options?: Parameters<typeof client.me.plan.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMePlanQueryKey>
  >({
    queryKey: getMePlanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMePlan<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMePlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMePlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMePlan<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMePlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMePlanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRetargetingQueryKey(options?: Parameters<typeof client.retargeting.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting', keyArgs] as const
}

export function getRetargetingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(options?: Parameters<typeof client.retargeting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingQueryKey>
  >({
    queryKey: getRetargetingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retargeting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRetargeting<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetargetingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetargeting<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetargetingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRetargetingMutationKey() {
  return ['retargeting', '/retargeting', 'POST'] as const
}

export function getPostRetargetingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.retargeting.post>[0]
      options?: Parameters<typeof client.retargeting.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetargetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRetargeting<
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.retargeting.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.retargeting.post>[0]
          options?: Parameters<typeof client.retargeting.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRetargetingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRetargetingCountQueryKey() {
  return ['retargeting', '/retargeting/count'] as const
}

export function getRetargetingCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.retargeting.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.count.get>>['error'], null>,
>(options?: Parameters<typeof client.retargeting.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.retargeting.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingCountQueryKey>
  >({
    queryKey: getRetargetingCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.retargeting.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRetargetingCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.retargeting.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retargeting.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetargetingCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetargetingCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.retargeting.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.retargeting.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetargetingCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRetargetingIdQueryKey(params: Parameters<typeof client.retargeting>[0]) {
  return ['retargeting', '/retargeting/{id}', params] as const
}

export function getRetargetingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdQueryKey>
  >({
    queryKey: getRetargetingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRetargetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRetargetingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRetargetingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRetargetingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRetargetingIdMutationKey() {
  return ['retargeting', '/retargeting/{id}', 'POST'] as const
}

export function getPostRetargetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retargeting>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.retargeting>['post']>[0]
      options?: Parameters<ReturnType<typeof client.retargeting>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetargetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRetargetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.retargeting>['post']>[0]
          options?: Parameters<ReturnType<typeof client.retargeting>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRetargetingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRetargetingIdMutationKey() {
  return ['retargeting', '/retargeting/{id}', 'DELETE'] as const
}

export function getDeleteRetargetingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.retargeting>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.retargeting>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.retargeting>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRetargetingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retargeting(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRetargetingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.retargeting>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.retargeting>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRetargetingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRetargetingIdDatapointsQueryKey(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints', params, keyArgs] as const
}

export function getRetargetingIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdDatapointsQueryKey>
  >({
    queryKey: getRetargetingIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRetargetingIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetargetingIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetargetingIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetargetingIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRetargetingIdDatapointsCountQueryKey(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints/count', params, keyArgs] as const
}

export function getRetargetingIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
  >({
    queryKey: getRetargetingIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .retargeting(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRetargetingIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRetargetingIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRetargetingIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.retargeting>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRetargetingIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tags.post>[0]
          options?: Parameters<typeof client.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsCountQueryKey(options?: Parameters<typeof client.tags.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/count', keyArgs] as const
}

export function getTagsCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsCountQueryKey>
  >({
    queryKey: getTagsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsCount<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsCount<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsTagIdQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{tagId}', params] as const
}

export function getTagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdQueryKey>
  >({
    queryKey: getTagsTagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsTagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagIdDatapointsQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints', params, keyArgs] as const
}

export function getTagsTagIdDatapointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdDatapointsQueryKey>
  >({
    queryKey: getTagsTagIdDatapointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagsTagIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsTagIdDatapoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdDatapointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagsTagIdDatapointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTagsTagIdDatapointsMutationKey() {
  return ['tags', '/tags/{tagId}/datapoints', 'DELETE'] as const
}

export function getDeleteTagsTagIdDatapointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdDatapointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).datapoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagIdDatapoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['datapoints']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsTagIdDatapointsMutationOptions<TError, TOnMutateResult>(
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

export function getTagsTagIdDatapointsCountQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints/count', params, keyArgs] as const
}

export function getTagsTagIdDatapointsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
  >({
    queryKey: getTagsTagIdDatapointsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagsTagIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsTagIdDatapointsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagsTagIdDatapointsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTagsTagIdDatapointsPatchMutationKey() {
  return ['tags', '/tags/{tagId}/datapoints/patch', 'PUT'] as const
}

export function getPutTagsTagIdDatapointsPatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdDatapointsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).datapoints.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagIdDatapointsPatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['patch']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['datapoints']['patch']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsTagIdDatapointsPatchMutationOptions<TError, TOnMutateResult>(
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

export function getTagsTagIdGroupsQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups', params, keyArgs] as const
}

export function getTagsTagIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdGroupsQueryKey>
  >({
    queryKey: getTagsTagIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsTagIdGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsTagIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsTagIdGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTagsTagIdGroupsMutationKey() {
  return ['tags', '/tags/{tagId}/groups', 'DELETE'] as const
}

export function getDeleteTagsTagIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsTagIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['groups']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsTagIdGroupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsTagIdGroupsCountQueryKey(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups/count', params, keyArgs] as const
}

export function getTagsTagIdGroupsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
  >({
    queryKey: getTagsTagIdGroupsCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .groups.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsTagIdGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTagsTagIdGroupsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTagsTagIdGroupsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTagsTagIdGroupsCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTagsTagIdGroupsPatchMutationKey() {
  return ['tags', '/tags/{tagId}/groups/patch', 'PUT'] as const
}

export function getPutTagsTagIdGroupsPatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdGroupsPatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).groups.patch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagIdGroupsPatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['patch']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['groups']['patch']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsTagIdGroupsPatchMutationOptions<TError, TOnMutateResult>(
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

export function getPutTagsTagIdNameMutationKey() {
  return ['tags', '/tags/{tagId}/name', 'PUT'] as const
}

export function getPutTagsTagIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['name']['put']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['name']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagsTagIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).name.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagsTagIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['name']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['name']['put']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['name']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagsTagIdNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
