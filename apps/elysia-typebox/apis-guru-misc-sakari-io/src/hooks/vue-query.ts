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

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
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
  const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdCampaignsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{accountId}/campaigns', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdCampaignsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdCampaignsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdCampaignsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .campaigns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdCampaignsMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/campaigns', 'POST'] as const
}

export function getPostV1AccountsAccountIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['campaigns']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdCampaignsMutationOptions<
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

export function getV1AccountsAccountIdCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{accountId}/campaigns/{campaignId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdCampaignsCampaignIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .campaigns(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdCampaignsCampaignId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdCampaignsCampaignIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .campaigns(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AccountsAccountIdCampaignsCampaignIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/campaigns/{campaignId}', 'PUT'] as const
}

export function getPutV1AccountsAccountIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsAccountIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .campaigns(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AccountsAccountIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['put']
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
  const mutationDefaults = getPutV1AccountsAccountIdCampaignsCampaignIdMutationOptions<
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

export function getDeleteV1AccountsAccountIdCampaignsCampaignIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/campaigns/{campaignId}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdCampaignsCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdCampaignsCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .campaigns(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['campaigns']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['campaigns']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdCampaignsCampaignIdMutationOptions<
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

export function getV1AccountsAccountIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{accountId}/contacts', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdContactsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdContactsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdContactsMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/contacts', 'POST'] as const
}

export function getPostV1AccountsAccountIdContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['contacts']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdContactsMutationOptions<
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

export function getV1AccountsAccountIdContactsContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{accountId}/contacts/{contactId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdContactsContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdContactsContactIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .contacts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdContactsContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdContactsContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdContactsContactIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .contacts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AccountsAccountIdContactsContactIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/contacts/{contactId}', 'PUT'] as const
}

export function getPutV1AccountsAccountIdContactsContactIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsAccountIdContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .contacts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AccountsAccountIdContactsContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['put']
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
  const mutationDefaults = getPutV1AccountsAccountIdContactsContactIdMutationOptions<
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

export function getDeleteV1AccountsAccountIdContactsContactIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/contacts/{contactId}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdContactsContactIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdContactsContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .contacts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdContactsContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['contacts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['contacts']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdContactsContactIdMutationOptions<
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

export function getV1AccountsAccountIdConversationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{accountId}/conversations', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdConversationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['conversations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdConversationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .conversations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdConversations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdConversationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdConversationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .conversations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdConversationsConversationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['conversations']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{accountId}/conversations/{conversationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdConversationsConversationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['conversations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AccountsAccountIdConversationsConversationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .conversations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['conversations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdConversationsConversationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AccountsAccountIdConversationsConversationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .conversations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AccountsAccountIdConversationsConversationIdCloseMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/conversations/{conversationId}/close', 'PUT'] as const
}

export function getPutV1AccountsAccountIdConversationsConversationIdCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['conversations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsAccountIdConversationsConversationIdCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .conversations(toValue(params2))
        .close.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AccountsAccountIdConversationsConversationIdClose<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['conversations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['conversations']>['close']['put']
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
  const mutationDefaults = getPutV1AccountsAccountIdConversationsConversationIdCloseMutationOptions<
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

export function getV1AccountsAccountIdMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{accountId}/messages', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdMessagesMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/messages', 'POST'] as const
}

export function getPostV1AccountsAccountIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['messages']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdMessagesMutationOptions<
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

export function getV1AccountsAccountIdMessagesMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['messages']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{accountId}/messages/{messageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['messages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdMessagesMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .messages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['messages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdMessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['messages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdMessagesMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .messages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AccountsAccountIdTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounts/{accountId}/templates', toValue(params), keyArgs] as const
}

export function getV1AccountsAccountIdTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdTemplatesMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/templates', 'POST'] as const
}

export function getPostV1AccountsAccountIdTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['templates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['templates']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdTemplatesMutationOptions<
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

export function getV1AccountsAccountIdTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
) {
  return [
    'v1',
    '/v1/accounts/{accountId}/templates/{templateId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1AccountsAccountIdTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdTemplatesTemplateIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .templates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdTemplatesTemplateIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .templates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AccountsAccountIdTemplatesTemplateIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/templates/{templateId}', 'PUT'] as const
}

export function getPutV1AccountsAccountIdTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsAccountIdTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .templates(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AccountsAccountIdTemplatesTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['put']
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
  const mutationDefaults = getPutV1AccountsAccountIdTemplatesTemplateIdMutationOptions<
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

export function getDeleteV1AccountsAccountIdTemplatesTemplateIdMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/templates/{templateId}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .templates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdTemplatesTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['templates']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdTemplatesTemplateIdMutationOptions<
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

export function getV1AccountsAccountIdWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
) {
  return ['v1', '/v1/accounts/{accountId}/webhooks', toValue(params)] as const
}

export function getV1AccountsAccountIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AccountsAccountIdWebhooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AccountsAccountIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AccountsAccountIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AccountsAccountIdWebhooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .accounts(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AccountsAccountIdWebhooksMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/webhooks', 'POST'] as const
}

export function getPostV1AccountsAccountIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsAccountIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(toValue(params)).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountsAccountIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.accounts>['webhooks']['post']>[1]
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
  const mutationDefaults = getPostV1AccountsAccountIdWebhooksMutationOptions<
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

export function getDeleteV1AccountsAccountIdWebhooksUrlMutationKey() {
  return ['v1', '/v1/accounts/{accountId}/webhooks/{url}', 'DELETE'] as const
}

export function getDeleteV1AccountsAccountIdWebhooksUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['webhooks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountsAccountIdWebhooksUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountsAccountIdWebhooksUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.accounts>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.accounts>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteV1AccountsAccountIdWebhooksUrlMutationOptions<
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

export function getPostV1ToolsSharefileMutationKey() {
  return ['v1', '/v1/tools/sharefile', 'POST'] as const
}

export function getPostV1ToolsSharefileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tools.sharefile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tools.sharefile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tools.sharefile.post>[0]
      options?: Parameters<typeof client.v1.tools.sharefile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ToolsSharefileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tools.sharefile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ToolsSharefile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tools.sharefile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.tools.sharefile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tools.sharefile.post>[0]
            options?: Parameters<typeof client.v1.tools.sharefile.post>[1]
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
  const mutationDefaults = getPostV1ToolsSharefileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
