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

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV2beta1AccountsAccountIdClientsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdClientsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1AccountsAccountIdClientsMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients', 'POST'] as const
}

export function getPostV2beta1AccountsAccountIdClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1AccountsAccountIdClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1.accounts(params).clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta1AccountsAccountIdClientsMutationOptions<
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

export function getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
    params,
    params2,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClientsClientAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdClientsClientAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients/{clientAccountId}', 'PUT'] as const
}

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2beta1AccountsAccountIdClientsClientAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2beta1AccountsAccountIdClientsClientAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['put']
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
  const mutationDefaults = getPutV2beta1AccountsAccountIdClientsClientAccountIdMutationOptions<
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

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsMutationKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    'POST',
  ] as const
}

export function getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdClientsClientAccountIdInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['post']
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
    getPostV2beta1AccountsAccountIdClientsClientAccountIdInvitationsMutationOptions<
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

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations/{invitationId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey
    >
  >({
    queryKey: getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .invitations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClientsClientAccountIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdClientsClientAccountIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .users(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryOptions<TData, TError>(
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

export function useSuspenseV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryOptions<TData, TError>(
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

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdMutationKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    'PUT',
  ] as const
}

export function getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .clients(params2)
        .users(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']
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
    getPutV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdMutationOptions<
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

export function getV2beta1AccountsAccountIdCreativesQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdCreativesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdCreativesQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdCreativesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1AccountsAccountIdCreativesMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives', 'POST'] as const
}

export function getPostV2beta1AccountsAccountIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1AccountsAccountIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1.accounts(params).creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta1AccountsAccountIdCreativesMutationOptions<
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

export function getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
    params,
    params2,
  ] as const
}

export function getV2beta1AccountsAccountIdCreativesCreativeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdCreativesCreativeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesCreativeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdCreativesCreativeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesCreativeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2beta1AccountsAccountIdCreativesCreativeIdMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives/{creativeId}', 'PUT'] as const
}

export function getPutV2beta1AccountsAccountIdCreativesCreativeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2beta1AccountsAccountIdCreativesCreativeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2beta1AccountsAccountIdCreativesCreativeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['put']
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
  const mutationDefaults = getPutV2beta1AccountsAccountIdCreativesCreativeIdMutationOptions<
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

export function getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives(params2)
        .dealAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdCreativesCreativeIdDealAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddMutationKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:add',
    'POST',
  ] as const
}

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:add']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:add']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives(params2)
        ['dealAssociations:add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:add']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:add']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:add']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:add']['post']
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
    getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddMutationOptions<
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

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveMutationKey() {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations:remove',
    'POST',
  ] as const
}

export function getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2beta1.accounts>['creatives']
          >['dealAssociations:remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .creatives(params2)
        ['dealAssociations:remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2beta1.accounts>['creatives']
        >['dealAssociations:remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['creatives']
              >['dealAssociations:remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2beta1.accounts>['creatives']
            >['dealAssociations:remove']['post']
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
    getPostV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveMutationOptions<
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

export function getV2beta1AccountsAccountIdFinalizedProposalsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/finalizedProposals', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdFinalizedProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdFinalizedProposalsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdFinalizedProposalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .finalizedProposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdFinalizedProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdFinalizedProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdFinalizedProposalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdFinalizedProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdFinalizedProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdFinalizedProposalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProductsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/products', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdProductsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProductsProductIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
) {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/products/{productId}', params, params2] as const
}

export function getV2beta1AccountsAccountIdProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdProductsProductIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdProductsProductIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdProductsProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProposalsQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdProposalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdProposalsQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdProposalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .proposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdProposalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdProposals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProposalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdProposalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1AccountsAccountIdProposalsMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals', 'POST'] as const
}

export function getPostV2beta1AccountsAccountIdProposalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1AccountsAccountIdProposalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1.accounts(params).proposals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1AccountsAccountIdProposals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta1AccountsAccountIdProposalsMutationOptions<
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

export function getV2beta1AccountsAccountIdProposalsProposalIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
    params,
    params2,
  ] as const
}

export function getV2beta1AccountsAccountIdProposalsProposalIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdProposalsProposalIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdProposalsProposalIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .proposals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdProposalsProposalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdProposalsProposalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdProposalsProposalIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdProposalsProposalIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2beta1AccountsAccountIdProposalsProposalIdMutationKey() {
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals/{proposalId}', 'PUT'] as const
}

export function getPutV2beta1AccountsAccountIdProposalsProposalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2beta1AccountsAccountIdProposalsProposalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .proposals(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2beta1AccountsAccountIdProposalsProposalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['put']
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
  const mutationDefaults = getPutV2beta1AccountsAccountIdProposalsProposalIdMutationOptions<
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

export function getV2beta1AccountsAccountIdPublisherProfilesQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/publisherProfiles', params, keyArgs] as const
}

export function getV2beta1AccountsAccountIdPublisherProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdPublisherProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .publisherProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdPublisherProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdPublisherProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdPublisherProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdPublisherProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/publisherProfiles/{publisherProfileId}',
    params,
    params2,
  ] as const
}

export function getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey>
  >({
    queryKey: getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2beta1
        .accounts(params)
        .publisherProfiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1AccountsAccountIdPublisherProfilesPublisherProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1.accounts>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidMetricsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidMetrics', params, keyArgs] as const
}

export function getV2beta1FilterSetNameBidMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameBidMetricsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameBidMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .bidMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameBidMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameBidMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameBidMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameBidMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidResponseErrorsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidResponseErrors', params, keyArgs] as const
}

export function getV2beta1FilterSetNameBidResponseErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameBidResponseErrorsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameBidResponseErrorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .bidResponseErrors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameBidResponseErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidResponseErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameBidResponseErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameBidResponseErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidResponseErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameBidResponseErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidResponsesWithoutBids', params, keyArgs] as const
}

export function getV2beta1FilterSetNameBidResponsesWithoutBidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .bidResponsesWithoutBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameBidResponsesWithoutBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameBidResponsesWithoutBidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameBidResponsesWithoutBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameBidResponsesWithoutBidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidRequestsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/filteredBidRequests', params, keyArgs] as const
}

export function getV2beta1FilterSetNameFilteredBidRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameFilteredBidRequestsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameFilteredBidRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .filteredBidRequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameFilteredBidRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameFilteredBidRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/filteredBids', params, keyArgs] as const
}

export function getV2beta1FilterSetNameFilteredBidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameFilteredBidsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameFilteredBidsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .filteredBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameFilteredBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameFilteredBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/creatives',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .filteredBids(params2)
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreatives<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .filteredBids(params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  params2: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameImpressionMetricsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/impressionMetrics', params, keyArgs] as const
}

export function getV2beta1FilterSetNameImpressionMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameImpressionMetricsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameImpressionMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .impressionMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameImpressionMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameImpressionMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameImpressionMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameImpressionMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameImpressionMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameImpressionMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameLosingBidsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/losingBids', params, keyArgs] as const
}

export function getV2beta1FilterSetNameLosingBidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameLosingBidsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameLosingBidsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .losingBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameLosingBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameLosingBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameLosingBidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameLosingBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameLosingBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameLosingBidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameNonBillableWinningBidsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/nonBillableWinningBids', params, keyArgs] as const
}

export function getV2beta1FilterSetNameNonBillableWinningBidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1FilterSetNameNonBillableWinningBidsQueryKey>
  >({
    queryKey: getV2beta1FilterSetNameNonBillableWinningBidsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .nonBillableWinningBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1FilterSetNameNonBillableWinningBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameNonBillableWinningBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1FilterSetNameNonBillableWinningBidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1FilterSetNameNonBillableWinningBids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1FilterSetNameNonBillableWinningBidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1FilterSetNameNonBillableWinningBidsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta1NameQueryKey(params: Parameters<typeof client.v2beta1>[0]) {
  return ['v2beta1', '/v2beta1/{name}', params] as const
}

export function getV2beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1NameQueryKey>
  >({
    queryKey: getV2beta1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2beta1NameMutationKey() {
  return ['v2beta1', '/v2beta1/{name}', 'DELETE'] as const
}

export function getDeleteV2beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2beta1OwnerNameFilterSetsQueryKey(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{ownerName}/filterSets', params, keyArgs] as const
}

export function getV2beta1OwnerNameFilterSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta1OwnerNameFilterSetsQueryKey>
  >({
    queryKey: getV2beta1OwnerNameFilterSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta1(params)
        .filterSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta1OwnerNameFilterSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1OwnerNameFilterSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta1OwnerNameFilterSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta1OwnerNameFilterSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta1OwnerNameFilterSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta1OwnerNameFilterSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta1OwnerNameFilterSetsMutationKey() {
  return ['v2beta1', '/v2beta1/{ownerName}/filterSets', 'POST'] as const
}

export function getPostV2beta1OwnerNameFilterSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta1OwnerNameFilterSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta1(params).filterSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta1OwnerNameFilterSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta1OwnerNameFilterSetsMutationOptions<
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
