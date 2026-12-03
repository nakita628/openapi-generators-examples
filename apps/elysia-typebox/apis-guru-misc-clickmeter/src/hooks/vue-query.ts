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

export function getAccountDomainwhitelistQueryKey(
  options?: Parameters<typeof client.account.domainwhitelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/domainwhitelist', keyArgs] as const
}

export function getAccountDomainwhitelistQueryOptions(
  options?: Parameters<typeof client.account.domainwhitelist.get>[0],
) {
  return {
    queryKey: getAccountDomainwhitelistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.domainwhitelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.domainwhitelist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountDomainwhitelistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.domainwhitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountDomainwhitelistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.domainwhitelist.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.domainwhitelist>[0]>) {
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
      const { data, error } = await client.account
        .domainwhitelist(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.domainwhitelist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountGuestsQueryOptions(
  options?: Parameters<typeof client.account.guests.get>[0],
) {
  return {
    queryKey: getAccountGuestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.guests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountGuests<
  TData = Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.guests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.guests.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountGuestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountGuestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.guests.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.guests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.guests.post>[0]
            options?: Parameters<typeof client.account.guests.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getAccountGuestsCountQueryOptions(
  options?: Parameters<typeof client.account.guests.count.get>[0],
) {
  return {
    queryKey: getAccountGuestsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.guests.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.guests.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.guests.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountGuestsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.guests.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountGuestsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.guests.count.get({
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

export function getAccountGuestsGuestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
) {
  return ['account', '/account/guests/{guestId}', toValue(params)] as const
}

export function getAccountGuestsGuestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: Parameters<ReturnType<typeof client.account.guests>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountGuestsGuestIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .guests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountGuestsGuestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountGuestsGuestIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .guests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>) {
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
      const { data, error } = await client.account.guests(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>) {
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
      const { data, error } = await client.account.guests(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/guests/{guestId}/permissions', toValue(params), keyArgs] as const
}

export function getAccountGuestsGuestIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountGuestsGuestIdPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .guests(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.guests>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountGuestsGuestIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountGuestsGuestIdPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .guests(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountGuestsGuestIdPermissionsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'account',
    '/account/guests/{guestId}/permissions/count',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAccountGuestsGuestIdPermissionsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: Parameters<ReturnType<typeof client.account.guests>['permissions']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountGuestsGuestIdPermissionsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .guests(toValue(params))
        .permissions.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.account.guests>['permissions']['count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountGuestsGuestIdPermissionsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAccountGuestsGuestIdPermissionsCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .guests(toValue(params))
          .permissions.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.guests>>[0]>,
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
        .guests(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.guests>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.guests>>[0]>,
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
        .guests(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.guests>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.account.guests>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountIpblacklistQueryOptions(
  options?: Parameters<typeof client.account.ipblacklist.get>[0],
) {
  return {
    queryKey: getAccountIpblacklistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.ipblacklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.ipblacklist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountIpblacklistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.ipblacklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountIpblacklistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.ipblacklist.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.ipblacklist>[0]>) {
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
      const { data, error } = await client.account
        .ipblacklist(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.ipblacklist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountPlanQueryOptions(
  options?: Parameters<typeof client.account.plan.get>[0],
) {
  return {
    queryKey: getAccountPlanQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountPlan<
  TData = Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.plan.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountPlanQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.plan.get({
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

export function getAggregatedQueryKey(options: Parameters<typeof client.aggregated.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated', keyArgs] as const
}

export function getAggregatedQueryOptions(options: Parameters<typeof client.aggregated.get>[0]) {
  return {
    queryKey: getAggregatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAggregated<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aggregated.get>>, { error: null }>['data'],
          ReturnType<typeof getAggregatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAggregatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregated.get({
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

export function getAggregatedListQueryKey(
  options: Parameters<typeof client.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/list', keyArgs] as const
}

export function getAggregatedListQueryOptions(
  options: Parameters<typeof client.aggregated.list.get>[0],
) {
  return {
    queryKey: getAggregatedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAggregatedList<
  TData = Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aggregated.list.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aggregated.list.get>>, { error: null }>['data'],
          ReturnType<typeof getAggregatedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAggregatedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregated.list.get({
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

export function getAggregatedSummaryConversionsQueryKey(
  options: Parameters<typeof client.aggregated.summary.conversions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/conversions', keyArgs] as const
}

export function getAggregatedSummaryConversionsQueryOptions(
  options: Parameters<typeof client.aggregated.summary.conversions.get>[0],
) {
  return {
    queryKey: getAggregatedSummaryConversionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregated.summary.conversions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.conversions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAggregatedSummaryConversionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAggregatedSummaryConversionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregated.summary.conversions.get({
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

export function getAggregatedSummaryDatapointsQueryKey(
  options: Parameters<typeof client.aggregated.summary.datapoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/datapoints', keyArgs] as const
}

export function getAggregatedSummaryDatapointsQueryOptions(
  options: Parameters<typeof client.aggregated.summary.datapoints.get>[0],
) {
  return {
    queryKey: getAggregatedSummaryDatapointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregated.summary.datapoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.datapoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAggregatedSummaryDatapointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAggregatedSummaryDatapointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregated.summary.datapoints.get({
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

export function getAggregatedSummaryGroupsQueryKey(
  options: Parameters<typeof client.aggregated.summary.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aggregated', '/aggregated/summary/groups', keyArgs] as const
}

export function getAggregatedSummaryGroupsQueryOptions(
  options: Parameters<typeof client.aggregated.summary.groups.get>[0],
) {
  return {
    queryKey: getAggregatedSummaryGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aggregated.summary.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aggregated.summary.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAggregatedSummaryGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aggregated.summary.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAggregatedSummaryGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aggregated.summary.groups.get({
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

export function getClickstreamQueryKey(options?: Parameters<typeof client.clickstream.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clickstream', '/clickstream', keyArgs] as const
}

export function getClickstreamQueryOptions(options?: Parameters<typeof client.clickstream.get>[0]) {
  return {
    queryKey: getClickstreamQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clickstream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClickstream<
  TData = Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickstream.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clickstream.get>>, { error: null }>['data'],
          ReturnType<typeof getClickstreamQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clickstream.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClickstreamQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clickstream.get({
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

export function getConversionsQueryKey(options?: Parameters<typeof client.conversions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions', keyArgs] as const
}

export function getConversionsQueryOptions(options?: Parameters<typeof client.conversions.get>[0]) {
  return {
    queryKey: getConversionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConversions<
  TData = Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conversions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conversions.get>>, { error: null }>['data'],
          ReturnType<typeof getConversionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.conversions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.conversions.post>[0]
            options?: Parameters<typeof client.conversions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getConversionsAggregatedListQueryOptions(
  options: Parameters<typeof client.conversions.aggregated.list.get>[0],
) {
  return {
    queryKey: getConversionsAggregatedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversions.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversions.aggregated.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsAggregatedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.conversions.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversionsAggregatedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversions.aggregated.list.get({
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

export function getConversionsCountQueryKey(
  options?: Parameters<typeof client.conversions.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/count', keyArgs] as const
}

export function getConversionsCountQueryOptions(
  options?: Parameters<typeof client.conversions.count.get>[0],
) {
  return {
    queryKey: getConversionsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conversions.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.conversions.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.conversions.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conversions.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConversionsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conversions.count.get({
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

export function getConversionsConversionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
) {
  return ['conversions', '/conversions/{conversionId}', toValue(params)] as const
}

export function getConversionsConversionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: Parameters<ReturnType<typeof client.conversions>['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversionsConversionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>) {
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
      const { data, error } = await client.conversions(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>) {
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
      const { data, error } = await client.conversions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversions',
    '/conversions/{conversionId}/aggregated',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversionsConversionIdAggregatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdAggregatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdAggregatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversionsConversionIdAggregatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .aggregated.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversionsConversionIdAggregatedListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversions',
    '/conversions/{conversionId}/aggregated/list',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversionsConversionIdAggregatedListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['aggregated']['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdAggregatedListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdAggregatedListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversionsConversionIdAggregatedListQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .aggregated.list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getConversionsConversionIdDatapointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversions',
    '/conversions/{conversionId}/datapoints',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversionsConversionIdDatapointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdDatapointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['datapoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdDatapointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversionsConversionIdDatapointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .datapoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>) {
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
        .conversions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.conversions>['datapoints']['batch']['patch']['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'conversions',
    '/conversions/{conversionId}/datapoints/count',
    toValue(params),
    keyArgs,
  ] as const
}

export function getConversionsConversionIdDatapointsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: Parameters<ReturnType<typeof client.conversions>['datapoints']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdDatapointsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversions>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdDatapointsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getConversionsConversionIdDatapointsCountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .datapoints.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>) {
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
      const { data, error } = await client
        .conversions(toValue(params))
        .datapoints.patch.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.conversions>['datapoints']['patch']['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversions', '/conversions/{conversionId}/hits', toValue(params), keyArgs] as const
}

export function getConversionsConversionIdHitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: Parameters<ReturnType<typeof client.conversions>['hits']['get']>[0],
) {
  return {
    queryKey: computed(() => getConversionsConversionIdHitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .conversions(toValue(params))
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.conversions>['hits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getConversionsConversionIdHitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getConversionsConversionIdHitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .conversions(toValue(params))
          .hits.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>) {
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
      const { data, error } = await client.conversions(toValue(params)).notes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.conversions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDatapointsQueryOptions(options?: Parameters<typeof client.datapoints.get>[0]) {
  return {
    queryKey: getDatapointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datapoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatapoints<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.datapoints.get>>, { error: null }>['data'],
          ReturnType<typeof getDatapointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatapointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datapoints.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.post>[0]
            options?: Parameters<typeof client.datapoints.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDatapointsAggregatedQueryOptions(
  options: Parameters<typeof client.datapoints.aggregated.get>[0],
) {
  return {
    queryKey: getDatapointsAggregatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datapoints.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsAggregatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatapointsAggregatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datapoints.aggregated.get({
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

export function getDatapointsAggregatedListQueryKey(
  options: Parameters<typeof client.datapoints.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/aggregated/list', keyArgs] as const
}

export function getDatapointsAggregatedListQueryOptions(
  options: Parameters<typeof client.datapoints.aggregated.list.get>[0],
) {
  return {
    queryKey: getDatapointsAggregatedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datapoints.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.datapoints.aggregated.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsAggregatedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.datapoints.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatapointsAggregatedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datapoints.aggregated.list.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.batch.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.batch.put>[0]
            options?: Parameters<typeof client.datapoints.batch.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.datapoints.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.datapoints.batch.post>[0]
            options?: Parameters<typeof client.datapoints.batch.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getDatapointsCountQueryOptions(
  options?: Parameters<typeof client.datapoints.count.get>[0],
) {
  return {
    queryKey: getDatapointsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.datapoints.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatapointsCount<
  TData = Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datapoints.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.datapoints.count.get>>, { error: null }>['data'],
          ReturnType<typeof getDatapointsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datapoints.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatapointsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.datapoints.count.get({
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

export function getDatapointsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
) {
  return ['datapoints', '/datapoints/{id}', toValue(params)] as const
}

export function getDatapointsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatapointsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datapoints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatapointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datapoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatapointsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datapoints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>) {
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
      const { data, error } = await client.datapoints(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>) {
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
      const { data, error } = await client.datapoints(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated', toValue(params), keyArgs] as const
}

export function getDatapointsIdAggregatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatapointsIdAggregatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datapoints(toValue(params))
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsIdAggregatedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDatapointsIdAggregatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datapoints(toValue(params))
          .aggregated.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatapointsIdAggregatedListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/aggregated/list', toValue(params), keyArgs] as const
}

export function getDatapointsIdAggregatedListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatapointsIdAggregatedListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datapoints(toValue(params))
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsIdAggregatedListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDatapointsIdAggregatedListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datapoints(toValue(params))
          .aggregated.list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>) {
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
      const { data, error } = await client.datapoints(toValue(params)).favourite.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datapoints', '/datapoints/{id}/hits', toValue(params), keyArgs] as const
}

export function getDatapointsIdHitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatapointsIdHitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .datapoints(toValue(params))
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.datapoints>['hits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatapointsIdHitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.datapoints>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatapointsIdHitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .datapoints(toValue(params))
          .hits.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>) {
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
      const { data, error } = await client.datapoints(toValue(params)).notes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.datapoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.domains.post>[0]
            options?: Parameters<typeof client.domains.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getDomainsCountQueryOptions(
  options?: Parameters<typeof client.domains.count.get>[0],
) {
  return {
    queryKey: getDomainsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsCount<
  TData = Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.count.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.count.get({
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

export function getDomainsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{id}', toValue(params)] as const
}

export function getDomainsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDomainsIdMutationKey() {
  return ['domains', '/domains/{id}', 'POST'] as const
}

export function getPostDomainsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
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
      const { data, error } = await client.domains(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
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
      const { data, error } = await client.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getGroupsQueryOptions(options?: Parameters<typeof client.groups.get>[0]) {
  return {
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getGroupsAggregatedQueryOptions(
  options: Parameters<typeof client.groups.aggregated.get>[0],
) {
  return {
    queryKey: getGroupsAggregatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.aggregated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsAggregatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsAggregatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.aggregated.get({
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

export function getGroupsAggregatedListQueryKey(
  options: Parameters<typeof client.groups.aggregated.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/aggregated/list', keyArgs] as const
}

export function getGroupsAggregatedListQueryOptions(
  options: Parameters<typeof client.groups.aggregated.list.get>[0],
) {
  return {
    queryKey: getGroupsAggregatedListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.aggregated.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.groups.aggregated.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsAggregatedListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.groups.aggregated.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsAggregatedListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.aggregated.list.get({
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

export function getGroupsCountQueryKey(options?: Parameters<typeof client.groups.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/count', keyArgs] as const
}

export function getGroupsCountQueryOptions(
  options?: Parameters<typeof client.groups.count.get>[0],
) {
  return {
    queryKey: getGroupsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.groups.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsCount<
  TData = Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.groups.count.get>>, { error: null }>['data'],
          ReturnType<typeof getGroupsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGroupsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.groups.count.get({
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

export function getGroupsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
  return ['groups', '/groups/{id}', toValue(params)] as const
}

export function getGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'POST'] as const
}

export function getPostGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated', toValue(params), keyArgs] as const
}

export function getGroupsIdAggregatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdAggregatedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .aggregated.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdAggregatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['aggregated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIdAggregatedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .aggregated.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupsIdAggregatedListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/list', toValue(params), keyArgs] as const
}

export function getGroupsIdAggregatedListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['list']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdAggregatedListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .aggregated.list.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdAggregatedListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupsIdAggregatedListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .aggregated.list.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupsIdAggregatedSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/aggregated/summary', toValue(params), keyArgs] as const
}

export function getGroupsIdAggregatedSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['aggregated']['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdAggregatedSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .aggregated.summary.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['aggregated']['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdAggregatedSummaryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupsIdAggregatedSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .aggregated.summary.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGroupsIdDatapointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints', toValue(params), keyArgs] as const
}

export function getGroupsIdDatapointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdDatapointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdDatapointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['datapoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIdDatapointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .datapoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).datapoints.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/datapoints/count', toValue(params), keyArgs] as const
}

export function getGroupsIdDatapointsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.groups>['datapoints']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdDatapointsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdDatapointsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getGroupsIdDatapointsCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .datapoints.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).favourite.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{id}/hits', toValue(params), keyArgs] as const
}

export function getGroupsIdHitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0],
) {
  return {
    queryKey: computed(() => getGroupsIdHitsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .groups(toValue(params))
        .hits.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['hits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGroupsIdHitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.groups>['hits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGroupsIdHitsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .groups(toValue(params))
          .hits.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>) {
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
      const { data, error } = await client.groups(toValue(params)).notes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getHitsQueryOptions(options: Parameters<typeof client.hits.get>[0]) {
  return {
    queryKey: getHitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHits<
  TData = Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hits.get>>, { error: null }>['data'],
          ReturnType<typeof getHitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hits.get({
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

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMePlanQueryKey() {
  return ['me', '/me/plan'] as const
}

export function getMePlanQueryOptions(options?: Parameters<typeof client.me.plan.get>[0]) {
  return {
    queryKey: getMePlanQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.plan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMePlan<
  TData = Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.plan.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.plan.get>>, { error: null }>['data'],
          ReturnType<typeof getMePlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMePlanQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.plan.get({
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

export function getRetargetingQueryKey(options?: Parameters<typeof client.retargeting.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting', keyArgs] as const
}

export function getRetargetingQueryOptions(options?: Parameters<typeof client.retargeting.get>[0]) {
  return {
    queryKey: getRetargetingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.retargeting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRetargeting<
  TData = Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.retargeting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.retargeting.get>>, { error: null }>['data'],
          ReturnType<typeof getRetargetingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRetargetingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.retargeting.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.retargeting.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.retargeting.post>[0]
            options?: Parameters<typeof client.retargeting.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getRetargetingCountQueryOptions(
  options?: Parameters<typeof client.retargeting.count.get>[0],
) {
  return {
    queryKey: getRetargetingCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.retargeting.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.retargeting.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.retargeting.count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRetargetingCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.retargeting.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRetargetingCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.retargeting.count.get({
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

export function getRetargetingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
) {
  return ['retargeting', '/retargeting/{id}', toValue(params)] as const
}

export function getRetargetingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0],
) {
  return {
    queryKey: computed(() => getRetargetingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .retargeting(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRetargetingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.retargeting>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRetargetingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .retargeting(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>) {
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
      const { data, error } = await client.retargeting(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>) {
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
      const { data, error } = await client.retargeting(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints', toValue(params), keyArgs] as const
}

export function getRetargetingIdDatapointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getRetargetingIdDatapointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .retargeting(toValue(params))
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.retargeting>['datapoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRetargetingIdDatapointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRetargetingIdDatapointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .retargeting(toValue(params))
          .datapoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRetargetingIdDatapointsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['retargeting', '/retargeting/{id}/datapoints/count', toValue(params), keyArgs] as const
}

export function getRetargetingIdDatapointsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: Parameters<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getRetargetingIdDatapointsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .retargeting(toValue(params))
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.retargeting>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.retargeting>['datapoints']['count']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRetargetingIdDatapointsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRetargetingIdDatapointsCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .retargeting(toValue(params))
          .datapoints.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsQueryKey(options?: Parameters<typeof client.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags', keyArgs] as const
}

export function getTagsQueryOptions(options?: Parameters<typeof client.tags.get>[0]) {
  return {
    queryKey: getTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getTagsCountQueryOptions(options?: Parameters<typeof client.tags.count.get>[0]) {
  return {
    queryKey: getTagsCountQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagsCount<
  TData = Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.count.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsCountQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.count.get({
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

export function getTagsTagIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return ['tags', '/tags/{tagId}', toValue(params)] as const
}

export function getTagsTagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTagsTagIdMutationKey() {
  return ['tags', '/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteTagsTagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsTagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints', toValue(params), keyArgs] as const
}

export function getTagsTagIdDatapointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdDatapointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .datapoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdDatapointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdDatapointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .datapoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).datapoints.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/datapoints/count', toValue(params), keyArgs] as const
}

export function getTagsTagIdDatapointsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['datapoints']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdDatapointsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .datapoints.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['datapoints']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdDatapointsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdDatapointsCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .datapoints.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).datapoints.patch.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups', toValue(params), keyArgs] as const
}

export function getTagsTagIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).groups.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/{tagId}/groups/count', toValue(params), keyArgs] as const
}

export function getTagsTagIdGroupsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['groups']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsTagIdGroupsCountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .groups.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['groups']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsTagIdGroupsCountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTagsTagIdGroupsCountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .groups.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).groups.patch.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).name.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
