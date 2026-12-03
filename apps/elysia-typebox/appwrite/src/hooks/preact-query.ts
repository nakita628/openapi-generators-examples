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

export function getAvatarsKey() {
  return ['avatars'] as const
}

export function getDatabasesKey() {
  return ['databases'] as const
}

export function getFunctionsKey() {
  return ['functions'] as const
}

export function getGraphqlKey() {
  return ['graphql'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getLocaleKey() {
  return ['locale'] as const
}

export function getMessagingKey() {
  return ['messaging'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getStorageKey() {
  return ['storage'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTokensKey() {
  return ['tokens'] as const
}

export function getUsersKey() {
  return ['users'] as const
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

export function getPatchAccountEmailMutationKey() {
  return ['account', '/account/email', 'PATCH'] as const
}

export function getPatchAccountEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.email.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.email.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.email.patch>[0]
      options?: Parameters<typeof client.account.email.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.email.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.email.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.email.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.email.patch>[0]
          options?: Parameters<typeof client.account.email.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountIdentitiesQueryKey(
  options?: Parameters<typeof client.account.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/identities', keyArgs] as const
}

export function getAccountIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.identities.get>>['error'], null>,
>(options?: Parameters<typeof client.account.identities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountIdentitiesQueryKey>
  >({
    queryKey: getAccountIdentitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountIdentities<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountIdentities<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountIdentitiesIdentityIdMutationKey() {
  return ['account', '/account/identities/{identityId}', 'DELETE'] as const
}

export function getDeleteAccountIdentitiesIdentityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountIdentitiesIdentityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.identities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountIdentitiesIdentityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.identities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.identities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountIdentitiesIdentityIdMutationOptions<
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

export function getPostAccountJwtsMutationKey() {
  return ['account', '/account/jwts', 'POST'] as const
}

export function getPostAccountJwtsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.jwts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.jwts.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.account.jwts.post>[0]
      options?: Parameters<typeof client.account.jwts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountJwtsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.jwts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountJwts<
  TError = Exclude<Awaited<ReturnType<typeof client.account.jwts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.jwts.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.account.jwts.post>[0]
          options?: Parameters<typeof client.account.jwts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountJwtsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountLogsQueryKey(options?: Parameters<typeof client.account.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/logs', keyArgs] as const
}

export function getAccountLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.account.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountLogsQueryKey>
  >({
    queryKey: getAccountLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountLogs<
  TData = Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountLogs<
  TData = Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAccountMfaMutationKey() {
  return ['account', '/account/mfa', 'PATCH'] as const
}

export function getPatchAccountMfaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.mfa.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.mfa.patch>[0]
      options?: Parameters<typeof client.account.mfa.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.mfa.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.mfa.patch>[0]
          options?: Parameters<typeof client.account.mfa.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountMfaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountMfaAuthenticatorsTypeMutationKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'PUT'] as const
}

export function getPutAccountMfaAuthenticatorsTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.mfa.authenticators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[0]
      options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountMfaAuthenticatorsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.authenticators(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[0]
          options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountMfaAuthenticatorsTypeMutationOptions<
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

export function getPostAccountMfaAuthenticatorsTypeMutationKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'POST'] as const
}

export function getPostAccountMfaAuthenticatorsTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.mfa.authenticators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[0]
      options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMfaAuthenticatorsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.authenticators(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[0]
          options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountMfaAuthenticatorsTypeMutationOptions<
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

export function getDeleteAccountMfaAuthenticatorsTypeMutationKey() {
  return ['account', '/account/mfa/authenticators/{type}', 'DELETE'] as const
}

export function getDeleteAccountMfaAuthenticatorsTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.mfa.authenticators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountMfaAuthenticatorsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.authenticators(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.mfa.authenticators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.mfa.authenticators>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.mfa.authenticators>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountMfaAuthenticatorsTypeMutationOptions<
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

export function getPutAccountMfaChallengeMutationKey() {
  return ['account', '/account/mfa/challenge', 'PUT'] as const
}

export function getPutAccountMfaChallengeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.mfa.challenge.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.mfa.challenge.put>[0]
      options?: Parameters<typeof client.account.mfa.challenge.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountMfaChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.challenge.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountMfaChallenge<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.mfa.challenge.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.mfa.challenge.put>[0]
          options?: Parameters<typeof client.account.mfa.challenge.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountMfaChallengeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountMfaChallengeMutationKey() {
  return ['account', '/account/mfa/challenge', 'POST'] as const
}

export function getPostAccountMfaChallengeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.mfa.challenge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.mfa.challenge.post>[0]
      options?: Parameters<typeof client.account.mfa.challenge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMfaChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa.challenge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountMfaChallenge<
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.challenge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.mfa.challenge.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.mfa.challenge.post>[0]
          options?: Parameters<typeof client.account.mfa.challenge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountMfaChallengeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountMfaFactorsQueryKey() {
  return ['account', '/account/mfa/factors'] as const
}

export function getAccountMfaFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.factors.get>>['error'], null>,
>(options?: Parameters<typeof client.account.mfa.factors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.mfa.factors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountMfaFactorsQueryKey>
  >({
    queryKey: getAccountMfaFactorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.mfa.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountMfaFactors<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.mfa.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountMfaFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountMfaFactors<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.mfa.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.mfa.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountMfaFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAccountMfaRecoveryCodesQueryKey() {
  return ['account', '/account/mfa/recovery-codes'] as const
}

export function getAccountMfaRecoveryCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountMfaRecoveryCodesQueryKey>
  >({
    queryKey: getAccountMfaRecoveryCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.mfa['recovery-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountMfaRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMfaRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountMfaRecoveryCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountMfaRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountMfaRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountMfaRecoveryCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountMfaRecoveryCodesMutationKey() {
  return ['account', '/account/mfa/recovery-codes', 'POST'] as const
}

export function getPostAccountMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa['recovery-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[0]
          options?: Parameters<(typeof client.account.mfa)['recovery-codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountMfaRecoveryCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountMfaRecoveryCodesMutationKey() {
  return ['account', '/account/mfa/recovery-codes', 'PATCH'] as const
}

export function getPatchAccountMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[0]
      options?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.mfa['recovery-codes'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[0]
          options?: Parameters<(typeof client.account.mfa)['recovery-codes']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountMfaRecoveryCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountNameMutationKey() {
  return ['account', '/account/name', 'PATCH'] as const
}

export function getPatchAccountNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.name.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.name.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.name.patch>[0]
      options?: Parameters<typeof client.account.name.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.name.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountName<
  TError = Exclude<Awaited<ReturnType<typeof client.account.name.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.name.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.name.patch>[0]
          options?: Parameters<typeof client.account.name.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountNameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountPasswordMutationKey() {
  return ['account', '/account/password', 'PATCH'] as const
}

export function getPatchAccountPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.password.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.password.patch>[0]
      options?: Parameters<typeof client.account.password.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.password.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.password.patch>[0]
          options?: Parameters<typeof client.account.password.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountPhoneMutationKey() {
  return ['account', '/account/phone', 'PATCH'] as const
}

export function getPatchAccountPhoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.phone.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.phone.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.phone.patch>[0]
      options?: Parameters<typeof client.account.phone.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.phone.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.phone.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.phone.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.phone.patch>[0]
          options?: Parameters<typeof client.account.phone.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountPhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountPrefsQueryKey() {
  return ['account', '/account/prefs'] as const
}

export function getAccountPrefsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(options?: Parameters<typeof client.account.prefs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountPrefsQueryKey>
  >({
    queryKey: getAccountPrefsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.prefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountPrefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountPrefsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchAccountPrefsMutationKey() {
  return ['account', '/account/prefs', 'PATCH'] as const
}

export function getPatchAccountPrefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.prefs.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.prefs.patch>[0]
      options?: Parameters<typeof client.account.prefs.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.prefs.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.prefs.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.prefs.patch>[0]
          options?: Parameters<typeof client.account.prefs.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountPrefsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountRecoveryMutationKey() {
  return ['account', '/account/recovery', 'PUT'] as const
}

export function getPutAccountRecoveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.recovery.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.recovery.put>[0]
      options?: Parameters<typeof client.account.recovery.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.recovery.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.recovery.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.recovery.put>[0]
          options?: Parameters<typeof client.account.recovery.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountRecoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountRecoveryMutationKey() {
  return ['account', '/account/recovery', 'POST'] as const
}

export function getPostAccountRecoveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.recovery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.recovery.post>[0]
      options?: Parameters<typeof client.account.recovery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRecoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.recovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRecovery<
  TError = Exclude<Awaited<ReturnType<typeof client.account.recovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.recovery.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.account.recovery.post>[0]
          options?: Parameters<typeof client.account.recovery.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountRecoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSessionsQueryKey() {
  return ['account', '/account/sessions'] as const
}

export function getAccountSessionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(options?: Parameters<typeof client.account.sessions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSessionsQueryKey>
  >({
    queryKey: getAccountSessionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSessions<
  TData = Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccountSessions<
  TData = Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountSessionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAccountSessionsMutationKey() {
  return ['account', '/account/sessions', 'DELETE'] as const
}

export function getDeleteAccountSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.sessions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.account.sessions.delete>[0]
      options?: Parameters<typeof client.account.sessions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sessions.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.account.sessions.delete>[0]
          options?: Parameters<typeof client.account.sessions.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountSessionsAnonymousMutationKey() {
  return ['account', '/account/sessions/anonymous', 'POST'] as const
}

export function getPostAccountSessionsAnonymousMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.sessions.anonymous.post>[0]
      options?: Parameters<typeof client.account.sessions.anonymous.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSessionsAnonymousMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions.anonymous.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSessionsAnonymous<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sessions.anonymous.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.account.sessions.anonymous.post>[0]
          options?: Parameters<typeof client.account.sessions.anonymous.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSessionsAnonymousMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountSessionsEmailMutationKey() {
  return ['account', '/account/sessions/email', 'POST'] as const
}

export function getPostAccountSessionsEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.email.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.sessions.email.post>[0]
      options?: Parameters<typeof client.account.sessions.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSessionsEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSessionsEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sessions.email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.sessions.email.post>[0]
          options?: Parameters<typeof client.account.sessions.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSessionsEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountSessionsMagicUrlMutationKey() {
  return ['account', '/account/sessions/magic-url', 'PUT'] as const
}

export function getPutAccountSessionsMagicUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account.sessions)['magic-url']['put']>[0]
      options?: Parameters<(typeof client.account.sessions)['magic-url']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountSessionsMagicUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions['magic-url'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountSessionsMagicUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.sessions)['magic-url']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.account.sessions)['magic-url']['put']>[0]
          options?: Parameters<(typeof client.account.sessions)['magic-url']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountSessionsMagicUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountSessionsPhoneMutationKey() {
  return ['account', '/account/sessions/phone', 'PUT'] as const
}

export function getPutAccountSessionsPhoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.phone.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.sessions.phone.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.sessions.phone.put>[0]
      options?: Parameters<typeof client.account.sessions.phone.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountSessionsPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions.phone.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountSessionsPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.phone.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sessions.phone.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.sessions.phone.put>[0]
          options?: Parameters<typeof client.account.sessions.phone.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountSessionsPhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountSessionsTokenMutationKey() {
  return ['account', '/account/sessions/token', 'POST'] as const
}

export function getPostAccountSessionsTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.sessions.token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.sessions.token.post>[0]
      options?: Parameters<typeof client.account.sessions.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountSessionsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountSessionsToken<
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.sessions.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.sessions.token.post>[0]
          options?: Parameters<typeof client.account.sessions.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountSessionsTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountSessionsSessionIdQueryKey(
  params: Parameters<typeof client.account.sessions>[0],
) {
  return ['account', '/account/sessions/{sessionId}', params] as const
}

export function getAccountSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSessionsSessionIdQueryKey>
  >({
    queryKey: getAccountSessionsSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAccountSessionsSessionIdMutationKey() {
  return ['account', '/account/sessions/{sessionId}', 'DELETE'] as const
}

export function getDeleteAccountSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.account.sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountSessionsSessionIdMutationOptions<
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

export function getPatchAccountSessionsSessionIdMutationKey() {
  return ['account', '/account/sessions/{sessionId}', 'PATCH'] as const
}

export function getPatchAccountSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.account.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.sessions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.account.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.sessions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.account.sessions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAccountStatusMutationKey() {
  return ['account', '/account/status', 'PATCH'] as const
}

export function getPatchAccountStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.status.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.account.status.patch>[0]
      options?: Parameters<typeof client.account.status.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.account.status.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.account.status.patch>[0]
          options?: Parameters<typeof client.account.status.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountTokensEmailMutationKey() {
  return ['account', '/account/tokens/email', 'POST'] as const
}

export function getPostAccountTokensEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.tokens.email.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.tokens.email.post>[0]
      options?: Parameters<typeof client.account.tokens.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTokensEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tokens.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTokensEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tokens.email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.tokens.email.post>[0]
          options?: Parameters<typeof client.account.tokens.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTokensEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountTokensMagicUrlMutationKey() {
  return ['account', '/account/tokens/magic-url', 'POST'] as const
}

export function getPostAccountTokensMagicUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.account.tokens)['magic-url']['post']>[0]
      options?: Parameters<(typeof client.account.tokens)['magic-url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTokensMagicUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tokens['magic-url'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTokensMagicUrl<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.account.tokens)['magic-url']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.account.tokens)['magic-url']['post']>[0]
          options?: Parameters<(typeof client.account.tokens)['magic-url']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTokensMagicUrlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountTokensOauth2ProviderQueryKey(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/tokens/oauth2/{provider}', params, keyArgs] as const
}

export function getAccountTokensOauth2ProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountTokensOauth2ProviderQueryKey>
  >({
    queryKey: getAccountTokensOauth2ProviderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.tokens
        .oauth2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAccountTokensOauth2Provider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTokensOauth2ProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAccountTokensOauth2ProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAccountTokensOauth2Provider<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.tokens.oauth2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountTokensOauth2ProviderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAccountTokensOauth2ProviderQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAccountTokensPhoneMutationKey() {
  return ['account', '/account/tokens/phone', 'POST'] as const
}

export function getPostAccountTokensPhoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.phone.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.tokens.phone.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.tokens.phone.post>[0]
      options?: Parameters<typeof client.account.tokens.phone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountTokensPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.tokens.phone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountTokensPhone<
  TError = Exclude<Awaited<ReturnType<typeof client.account.tokens.phone.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.tokens.phone.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.tokens.phone.post>[0]
          options?: Parameters<typeof client.account.tokens.phone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountTokensPhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountVerificationMutationKey() {
  return ['account', '/account/verification', 'PUT'] as const
}

export function getPutAccountVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.verification.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.verification.put>[0]
      options?: Parameters<typeof client.account.verification.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.verification.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.verification.put>[0]
          options?: Parameters<typeof client.account.verification.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountVerificationMutationKey() {
  return ['account', '/account/verification', 'POST'] as const
}

export function getPostAccountVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.verification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.verification.post>[0]
      options?: Parameters<typeof client.account.verification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.verification.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.verification.post>[0]
          options?: Parameters<typeof client.account.verification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountVerificationPhoneMutationKey() {
  return ['account', '/account/verification/phone', 'PUT'] as const
}

export function getPutAccountVerificationPhoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.verification.phone.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.verification.phone.put>[0]
      options?: Parameters<typeof client.account.verification.phone.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountVerificationPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verification.phone.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.verification.phone.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.account.verification.phone.put>[0]
          options?: Parameters<typeof client.account.verification.phone.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAccountVerificationPhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountVerificationPhoneMutationKey() {
  return ['account', '/account/verification/phone', 'POST'] as const
}

export function getPostAccountVerificationPhoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.verification.phone.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.verification.phone.post>[0]
      options?: Parameters<typeof client.account.verification.phone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerificationPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verification.phone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.verification.phone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.account.verification.phone.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.account.verification.phone.post>[0]
          options?: Parameters<typeof client.account.verification.phone.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountVerificationPhoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAvatarsBrowsersCodeQueryKey(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/browsers/{code}', params, keyArgs] as const
}

export function getAvatarsBrowsersCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsBrowsersCodeQueryKey>
  >({
    queryKey: getAvatarsBrowsersCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars
        .browsers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsBrowsersCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsBrowsersCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAvatarsBrowsersCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAvatarsBrowsersCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.browsers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsBrowsersCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAvatarsBrowsersCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAvatarsCreditCardsCodeQueryKey(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/credit-cards/{code}', params, keyArgs] as const
}

export function getAvatarsCreditCardsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsCreditCardsCodeQueryKey>
  >({
    queryKey: getAvatarsCreditCardsCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars['credit-cards'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsCreditCardsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsCreditCardsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAvatarsCreditCardsCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAvatarsCreditCardsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.avatars)['credit-cards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsCreditCardsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAvatarsCreditCardsCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAvatarsFaviconQueryKey(
  options: Parameters<typeof client.avatars.favicon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/favicon', keyArgs] as const
}

export function getAvatarsFaviconQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(options: Parameters<typeof client.avatars.favicon.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsFaviconQueryKey>
  >({
    queryKey: getAvatarsFaviconQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars.favicon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsFavicon<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsFaviconQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.favicon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAvatarsFaviconQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvatarsFavicon<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsFaviconQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.favicon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAvatarsFaviconQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvatarsFlagsCodeQueryKey(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/flags/{code}', params, keyArgs] as const
}

export function getAvatarsFlagsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsFlagsCodeQueryKey>
  >({
    queryKey: getAvatarsFlagsCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars
        .flags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsFlagsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsFlagsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAvatarsFlagsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvatarsFlagsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatars.flags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsFlagsCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAvatarsFlagsCodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvatarsImageQueryKey(options: Parameters<typeof client.avatars.image.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/image', keyArgs] as const
}

export function getAvatarsImageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(options: Parameters<typeof client.avatars.image.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsImageQueryKey>
  >({
    queryKey: getAvatarsImageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars.image.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsImage<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAvatarsImageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvatarsImage<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsImageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAvatarsImageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvatarsInitialsQueryKey(
  options?: Parameters<typeof client.avatars.initials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/initials', keyArgs] as const
}

export function getAvatarsInitialsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(options?: Parameters<typeof client.avatars.initials.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsInitialsQueryKey>
  >({
    queryKey: getAvatarsInitialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars.initials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsInitials<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsInitialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.avatars.initials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAvatarsInitialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvatarsInitials<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsInitialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.avatars.initials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAvatarsInitialsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAvatarsQrQueryKey(options: Parameters<typeof client.avatars.qr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/qr', keyArgs] as const
}

export function getAvatarsQrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(options: Parameters<typeof client.avatars.qr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAvatarsQrQueryKey>
  >({
    queryKey: getAvatarsQrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.avatars.qr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAvatarsQr<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.qr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAvatarsQrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAvatarsQr<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAvatarsQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.qr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAvatarsQrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDatabasesQueryKey(options?: Parameters<typeof client.databases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases', keyArgs] as const
}

export function getDatabasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(options?: Parameters<typeof client.databases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesQueryKey>
  >({
    queryKey: getDatabasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatabases<
  TData = Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatabases<
  TData = Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatabasesMutationKey() {
  return ['databases', '/databases', 'POST'] as const
}

export function getPostDatabasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.databases.post>[0]
      options?: Parameters<typeof client.databases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.databases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.databases.post>[0]
          options?: Parameters<typeof client.databases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabasesDatabaseIdQueryKey(params: Parameters<typeof client.databases>[0]) {
  return ['databases', '/databases/{databaseId}', params] as const
}

export function getDatabasesDatabaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: Parameters<ReturnType<typeof client.databases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.databases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.databases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatabasesDatabaseIdMutationKey() {
  return ['databases', '/databases/{databaseId}', 'PUT'] as const
}

export function getPutDatabasesDatabaseIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.databases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.databases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasesDatabaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasesDatabaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.databases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.databases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatabasesDatabaseIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatabasesDatabaseIdMutationKey() {
  return ['databases', '/databases/{databaseId}', 'DELETE'] as const
}

export function getDeleteDatabasesDatabaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.databases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesDatabaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.databases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.databases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatabasesDatabaseIdMutationOptions<TError, TOnMutateResult>(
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

export function getDatabasesDatabaseIdCollectionsQueryKey(
  params: Parameters<typeof client.databases>[0],
  options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases/{databaseId}/collections', params, keyArgs] as const
}

export function getDatabasesDatabaseIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatabasesDatabaseIdCollectionsMutationKey() {
  return ['databases', '/databases/{databaseId}/collections', 'POST'] as const
}

export function getPostDatabasesDatabaseIdCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.databases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.databases>['collections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.databases>['collections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(params).collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.databases>['collections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.databases>['collections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatabasesDatabaseIdCollectionsMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}',
    params,
    params2,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdMutationKey() {
  return ['databases', '/databases/{databaseId}/collections/{collectionId}', 'PUT'] as const
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasesDatabaseIdCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.databases(params).collections(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['put']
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
  const mutationDefaults = getPutDatabasesDatabaseIdCollectionsCollectionIdMutationOptions<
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

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdMutationKey() {
  return ['databases', '/databases/{databaseId}/collections/{collectionId}', 'DELETE'] as const
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesDatabaseIdCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['delete']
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
  const mutationDefaults = getDeleteDatabasesDatabaseIdCollectionsCollectionIdMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdAttributes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdAttributes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/boolean',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['boolean']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['boolean']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['boolean']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['boolean']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.boolean.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesBoolean<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['boolean']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['boolean']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['boolean']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/boolean/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.boolean(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['boolean']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['boolean']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/datetime',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['datetime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['datetime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['datetime']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['datetime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.datetime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['datetime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['datetime']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['datetime']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/datetime/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.datetime(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['datetime']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['datetime']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/email',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['email']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['email']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['email']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['email']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['email']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['email']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['email']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/email/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.email(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['email']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/enum',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['enum']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.enum.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnum<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['enum']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['enum']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['enum']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/enum/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.enum(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/float',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['float']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['float']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['float']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['float']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.float.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloat<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['float']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['float']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['float']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['float']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/float/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.float(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['float']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/integer',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['integer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['integer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['integer']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['integer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.integer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesInteger<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['integer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['integer']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['integer']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/integer/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.integer(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['integer']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['integer']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/ip',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesIp<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['ip']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['ip']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['ip']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesIpMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/ip/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.ip(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/relationship',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['relationship']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['relationship']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['relationship']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['relationship']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.relationship.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['relationship']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['relationship']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['relationship']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['relationship']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/string',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['string']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['string']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['string']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['string']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.string.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.databases>['collections']
        >['attributes']['string']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['string']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['string']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['string']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesStringMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/string/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.string(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['string']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/url',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.databases>['collections']
          >['attributes']['url']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.databases>['collections']
              >['attributes']['url']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['url']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.databases>['collections']
            >['attributes']['url']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/url/{key}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes.url(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    params,
    params2,
    params3,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryOptions<TData, TError>(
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

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryOptions<TData, TError>(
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

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    'DELETE',
  ] as const
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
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
    getDeleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}/relationship',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['relationship']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
          >['relationship']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['relationship']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['relationship']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .attributes(params3)
        .relationship.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationship<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
        >['relationship']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
              >['relationship']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['relationship']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']
            >['relationship']['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'PUT',
  ] as const
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['put']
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
  const mutationDefaults = getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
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

export function getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['post']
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
    getPostDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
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

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'DELETE',
  ] as const
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['delete']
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
    getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'PUT',
  ] as const
}

export function getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
    getPutDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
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

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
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
    getDeleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
            >['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdMutationOptions<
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

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/decrement',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['decrement']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['decrement']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['decrement']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['decrement']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)(params4)
        .decrement.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['decrement']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['decrement']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['decrement']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['decrement']['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}/{attribute}/increment',
    'PATCH',
  ] as const
}

export function getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['increment']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
          >['increment']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['increment']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['increment']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .documents(params3)(params4)
        .increment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrement<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
        >['increment']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
                >
              >['increment']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['increment']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']
              >
            >['increment']['patch']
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
    getPatchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .indexes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes',
    'POST',
  ] as const
}

export function getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabasesDatabaseIdCollectionsCollectionIdIndexes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['post']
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
  const mutationDefaults = getPostDatabasesDatabaseIdCollectionsCollectionIdIndexesMutationOptions<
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

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    params,
    params2,
    params3,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey>
  >({
    queryKey: getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .indexes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryOptions<TData, TError>(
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

export function useSuspenseDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryOptions<TData, TError>(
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

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyMutationKey() {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    'DELETE',
  ] as const
}

export function getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .databases(params)
        .collections(params2)
        .indexes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.databases>[0],
  params2: Parameters<ReturnType<typeof client.databases>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']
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
    getDeleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyMutationOptions<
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

export function getFunctionsQueryKey(options?: Parameters<typeof client.functions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions', keyArgs] as const
}

export function getFunctionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsQueryKey>
  >({
    queryKey: getFunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFunctionsMutationKey() {
  return ['functions', '/functions', 'POST'] as const
}

export function getPostFunctionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.functions.post>[0]
      options?: Parameters<typeof client.functions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctions<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.functions.post>[0]
          options?: Parameters<typeof client.functions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFunctionsRuntimesQueryKey() {
  return ['functions', '/functions/runtimes'] as const
}

export function getFunctionsRuntimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.runtimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.runtimes.get>>['error'], null>,
>(options?: Parameters<typeof client.functions.runtimes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsRuntimesQueryKey>
  >({
    queryKey: getFunctionsRuntimesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions.runtimes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsRuntimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.runtimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.runtimes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsRuntimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.runtimes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFunctionsRuntimesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFunctionsRuntimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.runtimes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.runtimes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.functions.runtimes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsRuntimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.runtimes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFunctionsRuntimesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFunctionsSpecificationsQueryKey() {
  return ['functions', '/functions/specifications'] as const
}

export function getFunctionsSpecificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.specifications.get>>['error'], null>,
>(options?: Parameters<typeof client.functions.specifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.functions.specifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsSpecificationsQueryKey>
  >({
    queryKey: getFunctionsSpecificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.functions.specifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsSpecifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.specifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.functions.specifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsSpecificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFunctionsSpecificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFunctionsSpecifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.functions.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.specifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.functions.specifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsSpecificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFunctionsSpecificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFunctionsFunctionIdQueryKey(params: Parameters<typeof client.functions>[0]) {
  return ['functions', '/functions/{functionId}', params] as const
}

export function getFunctionsFunctionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdQueryKey>
  >({
    queryKey: getFunctionsFunctionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFunctionsFunctionIdMutationKey() {
  return ['functions', '/functions/{functionId}', 'PUT'] as const
}

export function getPutFunctionsFunctionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFunctionsFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFunctionsFunctionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFunctionsFunctionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFunctionsFunctionIdMutationKey() {
  return ['functions', '/functions/{functionId}', 'DELETE'] as const
}

export function getDeleteFunctionsFunctionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFunctionsFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFunctionsFunctionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.functions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFunctionsFunctionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchFunctionsFunctionIdDeploymentMutationKey() {
  return ['functions', '/functions/{functionId}/deployment', 'PATCH'] as const
}

export function getPatchFunctionsFunctionIdDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFunctionsFunctionIdDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).deployment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFunctionsFunctionIdDeployment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['deployment']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['deployment']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFunctionsFunctionIdDeploymentMutationOptions<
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

export function getFunctionsFunctionIdDeploymentsQueryKey(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/deployments', params, keyArgs] as const
}

export function getFunctionsFunctionIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdDeploymentsQueryKey>
  >({
    queryKey: getFunctionsFunctionIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFunctionsFunctionIdDeploymentsMutationKey() {
  return ['functions', '/functions/{functionId}/deployments', 'POST'] as const
}

export function getPostFunctionsFunctionIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['deployments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsFunctionIdDeploymentsMutationOptions<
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

export function getPostFunctionsFunctionIdDeploymentsDuplicateMutationKey() {
  return ['functions', '/functions/{functionId}/deployments/duplicate', 'POST'] as const
}

export function getPostFunctionsFunctionIdDeploymentsDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.functions>['deployments']['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdDeploymentsDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .deployments.duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdDeploymentsDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.functions>['deployments']['duplicate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.functions>['deployments']['duplicate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.functions>['deployments']['duplicate']['post']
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
  const mutationDefaults = getPostFunctionsFunctionIdDeploymentsDuplicateMutationOptions<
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

export function getPostFunctionsFunctionIdDeploymentsTemplateMutationKey() {
  return ['functions', '/functions/{functionId}/deployments/template', 'POST'] as const
}

export function getPostFunctionsFunctionIdDeploymentsTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['deployments']['template']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.functions>['deployments']['template']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdDeploymentsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .deployments.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdDeploymentsTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.functions>['deployments']['template']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.functions>['deployments']['template']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.functions>['deployments']['template']['post']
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
  const mutationDefaults = getPostFunctionsFunctionIdDeploymentsTemplateMutationOptions<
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

export function getPostFunctionsFunctionIdDeploymentsVcsMutationKey() {
  return ['functions', '/functions/{functionId}/deployments/vcs', 'POST'] as const
}

export function getPostFunctionsFunctionIdDeploymentsVcsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdDeploymentsVcsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).deployments.vcs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdDeploymentsVcs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsFunctionIdDeploymentsVcsMutationOptions<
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

export function getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
) {
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}',
    params,
    params2,
  ] as const
}

export function getFunctionsFunctionIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFunctionsFunctionIdDeploymentsDeploymentIdMutationKey() {
  return ['functions', '/functions/{functionId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function getDeleteFunctionsFunctionIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFunctionsFunctionIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFunctionsFunctionIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['delete']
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
  const mutationDefaults = getDeleteFunctionsFunctionIdDeploymentsDeploymentIdMutationOptions<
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

export function getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey>
  >({
    queryKey: getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .deployments(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdDeploymentsDeploymentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdDeploymentsDeploymentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusMutationKey() {
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}/status',
    'PATCH',
  ] as const
}

export function getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .deployments(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFunctionsFunctionIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['deployments']>['status']['patch']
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
  const mutationDefaults = getPatchFunctionsFunctionIdDeploymentsDeploymentIdStatusMutationOptions<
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

export function getFunctionsFunctionIdExecutionsQueryKey(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/executions', params, keyArgs] as const
}

export function getFunctionsFunctionIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdExecutionsQueryKey>
  >({
    queryKey: getFunctionsFunctionIdExecutionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdExecutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdExecutionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFunctionsFunctionIdExecutionsMutationKey() {
  return ['functions', '/functions/{functionId}/executions', 'POST'] as const
}

export function getPostFunctionsFunctionIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['executions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['executions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['executions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['executions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsFunctionIdExecutionsMutationOptions<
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

export function getFunctionsFunctionIdExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
) {
  return ['functions', '/functions/{functionId}/executions/{executionId}', params, params2] as const
}

export function getFunctionsFunctionIdExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdExecutionsExecutionIdQueryKey>
  >({
    queryKey: getFunctionsFunctionIdExecutionsExecutionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .executions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdExecutionsExecutionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFunctionsFunctionIdExecutionsExecutionIdMutationKey() {
  return ['functions', '/functions/{functionId}/executions/{executionId}', 'DELETE'] as const
}

export function getDeleteFunctionsFunctionIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFunctionsFunctionIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .executions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFunctionsFunctionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['executions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['executions']>['delete']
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
  const mutationDefaults = getDeleteFunctionsFunctionIdExecutionsExecutionIdMutationOptions<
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

export function getFunctionsFunctionIdVariablesQueryKey(
  params: Parameters<typeof client.functions>[0],
) {
  return ['functions', '/functions/{functionId}/variables', params] as const
}

export function getFunctionsFunctionIdVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdVariablesQueryKey>
  >({
    queryKey: getFunctionsFunctionIdVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFunctionsFunctionIdVariablesMutationKey() {
  return ['functions', '/functions/{functionId}/variables', 'POST'] as const
}

export function getPostFunctionsFunctionIdVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.functions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.functions>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.functions>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFunctionsFunctionIdVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFunctionsFunctionIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.functions>['variables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.functions>['variables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFunctionsFunctionIdVariablesMutationOptions<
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

export function getFunctionsFunctionIdVariablesVariableIdQueryKey(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
) {
  return ['functions', '/functions/{functionId}/variables/{variableId}', params, params2] as const
}

export function getFunctionsFunctionIdVariablesVariableIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFunctionsFunctionIdVariablesVariableIdQueryKey>
  >({
    queryKey: getFunctionsFunctionIdVariablesVariableIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .functions(params)
        .variables(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFunctionsFunctionIdVariablesVariableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdVariablesVariableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFunctionsFunctionIdVariablesVariableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFunctionsFunctionIdVariablesVariableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFunctionsFunctionIdVariablesVariableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFunctionsFunctionIdVariablesVariableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFunctionsFunctionIdVariablesVariableIdMutationKey() {
  return ['functions', '/functions/{functionId}/variables/{variableId}', 'PUT'] as const
}

export function getPutFunctionsFunctionIdVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFunctionsFunctionIdVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.functions(params).variables(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['variables']>['put']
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
  const mutationDefaults = getPutFunctionsFunctionIdVariablesVariableIdMutationOptions<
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

export function getDeleteFunctionsFunctionIdVariablesVariableIdMutationKey() {
  return ['functions', '/functions/{functionId}/variables/{variableId}', 'DELETE'] as const
}

export function getDeleteFunctionsFunctionIdVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFunctionsFunctionIdVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .functions(params)
        .variables(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFunctionsFunctionIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.functions>[0],
  params2: Parameters<ReturnType<typeof client.functions>['variables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.functions>['variables']>['delete']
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
  const mutationDefaults = getDeleteFunctionsFunctionIdVariablesVariableIdMutationOptions<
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

export function getPostGraphqlMutationKey() {
  return ['graphql', '/graphql', 'POST'] as const
}

export function getPostGraphqlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.graphql.post>[0]
      options?: Parameters<typeof client.graphql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphqlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graphql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGraphql<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.graphql.post>[0]
          options?: Parameters<typeof client.graphql.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGraphqlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGraphqlMutationMutationKey() {
  return ['graphql', '/graphql/mutation', 'POST'] as const
}

export function getPostGraphqlMutationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.mutation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.graphql.mutation.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.graphql.mutation.post>[0]
      options?: Parameters<typeof client.graphql.mutation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGraphqlMutationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.graphql.mutation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGraphqlMutation<
  TError = Exclude<Awaited<ReturnType<typeof client.graphql.mutation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.graphql.mutation.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.graphql.mutation.post>[0]
          options?: Parameters<typeof client.graphql.mutation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGraphqlMutationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthAntiVirusQueryKey() {
  return ['health', '/health/anti-virus'] as const
}

export function getHealthAntiVirusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthAntiVirusQueryKey>
  >({
    queryKey: getHealthAntiVirusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health['anti-virus'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthAntiVirus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAntiVirusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthAntiVirusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthAntiVirus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthAntiVirusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthAntiVirusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthCacheQueryKey() {
  return ['health', '/health/cache'] as const
}

export function getHealthCacheQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(options?: Parameters<typeof client.health.cache.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthCacheQueryKey>
  >({
    queryKey: getHealthCacheQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthCache<
  TData = Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthCache<
  TData = Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthCacheQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthCacheQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthCertificateQueryKey(
  options?: Parameters<typeof client.health.certificate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/certificate', keyArgs] as const
}

export function getHealthCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.certificate.get>>['error'], null>,
>(options?: Parameters<typeof client.health.certificate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthCertificateQueryKey>
  >({
    queryKey: getHealthCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthCertificate<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.certificate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthCertificate<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.certificate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.certificate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.certificate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthCertificateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthDbQueryKey() {
  return ['health', '/health/db'] as const
}

export function getHealthDbQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(options?: Parameters<typeof client.health.db.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthDbQueryKey>
  >({
    queryKey: getHealthDbQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.db.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthDb<
  TData = Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthDbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthDbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthDb<
  TData = Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthDbQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthDbQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthPubsubQueryKey() {
  return ['health', '/health/pubsub'] as const
}

export function getHealthPubsubQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(options?: Parameters<typeof client.health.pubsub.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthPubsubQueryKey>
  >({
    queryKey: getHealthPubsubQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.pubsub.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthPubsub<
  TData = Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthPubsubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.pubsub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthPubsubQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthPubsub<
  TData = Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthPubsubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.pubsub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthPubsubQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueBuildsQueryKey(
  options?: Parameters<typeof client.health.queue.builds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/builds', keyArgs] as const
}

export function getHealthQueueBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.builds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.builds.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.builds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.builds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueBuildsQueryKey>
  >({
    queryKey: getHealthQueueBuildsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueBuilds<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.builds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.builds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueBuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueBuilds<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.builds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.builds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueBuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueCertificatesQueryKey(
  options?: Parameters<typeof client.health.queue.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/certificates', keyArgs] as const
}

export function getHealthQueueCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.certificates.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.certificates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueCertificatesQueryKey>
  >({
    queryKey: getHealthQueueCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueCertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueCertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueCertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueCertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueDatabasesQueryKey(
  options?: Parameters<typeof client.health.queue.databases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/databases', keyArgs] as const
}

export function getHealthQueueDatabasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.databases.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.databases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.databases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueDatabasesQueryKey>
  >({
    queryKey: getHealthQueueDatabasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueDatabases<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.databases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueDatabases<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.databases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.databases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueDatabasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueDatabasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueDeletesQueryKey(
  options?: Parameters<typeof client.health.queue.deletes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/deletes', keyArgs] as const
}

export function getHealthQueueDeletesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.deletes.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.deletes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.deletes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueDeletesQueryKey>
  >({
    queryKey: getHealthQueueDeletesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.deletes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueDeletes<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.deletes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueDeletesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.deletes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueDeletesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueDeletes<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.deletes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueDeletesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.deletes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueDeletesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueFailedNameQueryKey(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/failed/{name}', params, keyArgs] as const
}

export function getHealthQueueFailedNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueFailedNameQueryKey>
  >({
    queryKey: getHealthQueueFailedNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue
        .failed(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueFailedName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueFailedNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHealthQueueFailedNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHealthQueueFailedName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.health.queue.failed>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueFailedNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHealthQueueFailedNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHealthQueueFunctionsQueryKey(
  options?: Parameters<typeof client.health.queue.functions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/functions', keyArgs] as const
}

export function getHealthQueueFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.functions.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.functions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.functions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueFunctionsQueryKey>
  >({
    queryKey: getHealthQueueFunctionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueFunctions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.functions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.functions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueFunctionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueLogsQueryKey(
  options?: Parameters<typeof client.health.queue.logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/logs', keyArgs] as const
}

export function getHealthQueueLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueLogsQueryKey>
  >({
    queryKey: getHealthQueueLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.queue.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueMailsQueryKey(
  options?: Parameters<typeof client.health.queue.mails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/mails', keyArgs] as const
}

export function getHealthQueueMailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.mails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.mails.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.mails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueMailsQueryKey>
  >({
    queryKey: getHealthQueueMailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.mails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueMails<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.mails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.mails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.mails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueMailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueMails<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.mails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.mails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.queue.mails.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.mails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueMailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueMessagingQueryKey(
  options?: Parameters<typeof client.health.queue.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/messaging', keyArgs] as const
}

export function getHealthQueueMessagingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.messaging.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.messaging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.messaging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueMessagingQueryKey>
  >({
    queryKey: getHealthQueueMessagingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.messaging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueMessaging<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.messaging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMessagingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.messaging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueMessagingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueMessaging<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.messaging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMessagingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.messaging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueMessagingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueMigrationsQueryKey(
  options?: Parameters<typeof client.health.queue.migrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/migrations', keyArgs] as const
}

export function getHealthQueueMigrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.migrations.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.migrations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueMigrationsQueryKey>
  >({
    queryKey: getHealthQueueMigrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.migrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueMigrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.migrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueMigrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueMigrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.migrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueMigrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueMigrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueStatsResourcesQueryKey(
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-resources', keyArgs] as const
}

export function getHealthQueueStatsResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueStatsResourcesQueryKey>
  >({
    queryKey: getHealthQueueStatsResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue['stats-resources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueStatsResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueStatsResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueStatsResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueStatsResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueStatsResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueStatsResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueStatsUsageQueryKey(
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-usage', keyArgs] as const
}

export function getHealthQueueStatsUsageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueStatsUsageQueryKey>
  >({
    queryKey: getHealthQueueStatsUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue['stats-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueStatsUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueStatsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueStatsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueStatsUsage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueStatsUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueStatsUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthQueueWebhooksQueryKey(
  options?: Parameters<typeof client.health.queue.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/webhooks', keyArgs] as const
}

export function getHealthQueueWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.health.queue.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueueWebhooksQueryKey>
  >({
    queryKey: getHealthQueueWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.queue.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthQueueWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueueWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthQueueWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.queue.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueueWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueueWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthStorageQueryKey() {
  return ['health', '/health/storage'] as const
}

export function getHealthStorageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(options?: Parameters<typeof client.health.storage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthStorageQueryKey>
  >({
    queryKey: getHealthStorageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthStorage<
  TData = Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthStorage<
  TData = Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthStorageLocalQueryKey() {
  return ['health', '/health/storage/local'] as const
}

export function getHealthStorageLocalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.storage.local.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.local.get>>['error'], null>,
>(options?: Parameters<typeof client.health.storage.local.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.storage.local.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthStorageLocalQueryKey>
  >({
    queryKey: getHealthStorageLocalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.storage.local.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthStorageLocal<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.storage.local.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.local.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.storage.local.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthStorageLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.local.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthStorageLocalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthStorageLocal<
  TData = Extract<
    Awaited<ReturnType<typeof client.health.storage.local.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.local.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.health.storage.local.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHealthStorageLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.local.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthStorageLocalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthTimeQueryKey() {
  return ['health', '/health/time'] as const
}

export function getHealthTimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(options?: Parameters<typeof client.health.time.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthTimeQueryKey>
  >({
    queryKey: getHealthTimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthTime<
  TData = Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthTime<
  TData = Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleQueryKey() {
  return ['locale', '/locale'] as const
}

export function getLocaleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleQueryKey>
  >({
    queryKey: getLocaleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocale<
  TData = Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocale<
  TData = Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleCodesQueryKey() {
  return ['locale', '/locale/codes'] as const
}

export function getLocaleCodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleCodesQueryKey>
  >({
    queryKey: getLocaleCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleCodes<
  TData = Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleCodes<
  TData = Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleContinentsQueryKey() {
  return ['locale', '/locale/continents'] as const
}

export function getLocaleContinentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.continents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.continents.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.continents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleContinentsQueryKey>
  >({
    queryKey: getLocaleContinentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.continents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleContinents<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.continents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.continents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleContinentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.continents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleContinentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleContinents<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.continents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.continents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.continents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleContinentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.continents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleContinentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleCountriesQueryKey() {
  return ['locale', '/locale/countries'] as const
}

export function getLocaleCountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleCountriesQueryKey>
  >({
    queryKey: getLocaleCountriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleCountries<
  TData = Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleCountries<
  TData = Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleCountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleCountriesEuQueryKey() {
  return ['locale', '/locale/countries/eu'] as const
}

export function getLocaleCountriesEuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.eu.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.countries.eu.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.countries.eu.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleCountriesEuQueryKey>
  >({
    queryKey: getLocaleCountriesEuQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.countries.eu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleCountriesEu<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.eu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesEuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.eu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleCountriesEuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleCountriesEu<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.eu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesEuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.eu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleCountriesEuQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleCountriesPhonesQueryKey() {
  return ['locale', '/locale/countries/phones'] as const
}

export function getLocaleCountriesPhonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.phones.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.countries.phones.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleCountriesPhonesQueryKey>
  >({
    queryKey: getLocaleCountriesPhonesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.countries.phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleCountriesPhones<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.phones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.phones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleCountriesPhonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleCountriesPhones<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.phones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCountriesPhonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.phones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleCountriesPhonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleCurrenciesQueryKey() {
  return ['locale', '/locale/currencies'] as const
}

export function getLocaleCurrenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.currencies.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleCurrenciesQueryKey>
  >({
    queryKey: getLocaleCurrenciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleCurrencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleCurrencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.locale.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocaleLanguagesQueryKey() {
  return ['locale', '/locale/languages'] as const
}

export function getLocaleLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.locale.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocaleLanguagesQueryKey>
  >({
    queryKey: getLocaleLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locale.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocaleLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocaleLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocaleLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocaleLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocaleLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMessagingMessagesQueryKey(
  options?: Parameters<typeof client.messaging.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages', keyArgs] as const
}

export function getMessagingMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingMessagesQueryKey>
  >({
    queryKey: getMessagingMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagingMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagingMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messaging.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagingMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMessagingMessagesEmailMutationKey() {
  return ['messaging', '/messaging/messages/email', 'POST'] as const
}

export function getPostMessagingMessagesEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.email.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.messages.email.post>[0]
      options?: Parameters<typeof client.messaging.messages.email.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingMessagesEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingMessagesEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.email.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.messages.email.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.messages.email.post>[0]
          options?: Parameters<typeof client.messaging.messages.email.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingMessagesEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingMessagesEmailMessageIdMutationKey() {
  return ['messaging', '/messaging/messages/email/{messageId}', 'PATCH'] as const
}

export function getPatchMessagingMessagesEmailMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.messages.email>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingMessagesEmailMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.email(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingMessagesEmailMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.messages.email>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages.email>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.messages.email>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingMessagesEmailMessageIdMutationOptions<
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

export function getPostMessagingMessagesPushMutationKey() {
  return ['messaging', '/messaging/messages/push', 'POST'] as const
}

export function getPostMessagingMessagesPushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.push.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.messages.push.post>[0]
      options?: Parameters<typeof client.messaging.messages.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingMessagesPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingMessagesPush<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.messages.push.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.messages.push.post>[0]
          options?: Parameters<typeof client.messaging.messages.push.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingMessagesPushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingMessagesPushMessageIdMutationKey() {
  return ['messaging', '/messaging/messages/push/{messageId}', 'PATCH'] as const
}

export function getPatchMessagingMessagesPushMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.messages.push>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingMessagesPushMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.push(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingMessagesPushMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.messages.push>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages.push>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.messages.push>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingMessagesPushMessageIdMutationOptions<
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

export function getPostMessagingMessagesSmsMutationKey() {
  return ['messaging', '/messaging/messages/sms', 'POST'] as const
}

export function getPostMessagingMessagesSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.messages.sms.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.messages.sms.post>[0]
      options?: Parameters<typeof client.messaging.messages.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingMessagesSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingMessagesSms<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.messages.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.messages.sms.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.messages.sms.post>[0]
          options?: Parameters<typeof client.messaging.messages.sms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingMessagesSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingMessagesSmsMessageIdMutationKey() {
  return ['messaging', '/messaging/messages/sms/{messageId}', 'PATCH'] as const
}

export function getPatchMessagingMessagesSmsMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.messages.sms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingMessagesSmsMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages.sms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingMessagesSmsMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.messages.sms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages.sms>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.messages.sms>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingMessagesSmsMessageIdMutationOptions<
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

export function getMessagingMessagesMessageIdQueryKey(
  params: Parameters<typeof client.messaging.messages>[0],
) {
  return ['messaging', '/messaging/messages/{messageId}', params] as const
}

export function getMessagingMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingMessagesMessageIdQueryKey>
  >({
    queryKey: getMessagingMessagesMessageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMessagingMessagesMessageIdMutationKey() {
  return ['messaging', '/messaging/messages/{messageId}', 'DELETE'] as const
}

export function getDeleteMessagingMessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingMessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.messages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagingMessagesMessageIdMutationOptions<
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

export function getMessagingMessagesMessageIdLogsQueryKey(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/logs', params, keyArgs] as const
}

export function getMessagingMessagesMessageIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingMessagesMessageIdLogsQueryKey>
  >({
    queryKey: getMessagingMessagesMessageIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .messages(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingMessagesMessageIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingMessagesMessageIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingMessagesMessageIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingMessagesMessageIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagingMessagesMessageIdTargetsQueryKey(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/targets', params, keyArgs] as const
}

export function getMessagingMessagesMessageIdTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingMessagesMessageIdTargetsQueryKey>
  >({
    queryKey: getMessagingMessagesMessageIdTargetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .messages(params)
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingMessagesMessageIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingMessagesMessageIdTargetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingMessagesMessageIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingMessagesMessageIdTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingMessagesMessageIdTargetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagingProvidersQueryKey(
  options?: Parameters<typeof client.messaging.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/providers', keyArgs] as const
}

export function getMessagingProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messaging.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProvidersQueryKey>
  >({
    queryKey: getMessagingProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagingProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagingProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.messaging.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagingProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMessagingProvidersApnsMutationKey() {
  return ['messaging', '/messaging/providers/apns', 'POST'] as const
}

export function getPostMessagingProvidersApnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.apns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.apns.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.apns.post>[0]
      options?: Parameters<typeof client.messaging.providers.apns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersApnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.apns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersApns<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.apns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.apns.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.apns.post>[0]
          options?: Parameters<typeof client.messaging.providers.apns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersApnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersApnsProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/apns/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersApnsProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.apns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersApnsProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.apns(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersApnsProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.apns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.apns>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.apns>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersApnsProviderIdMutationOptions<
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

export function getPostMessagingProvidersFcmMutationKey() {
  return ['messaging', '/messaging/providers/fcm', 'POST'] as const
}

export function getPostMessagingProvidersFcmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.fcm.post>[0]
      options?: Parameters<typeof client.messaging.providers.fcm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersFcmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.fcm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersFcm<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.fcm.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.fcm.post>[0]
          options?: Parameters<typeof client.messaging.providers.fcm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersFcmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersFcmProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/fcm/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersFcmProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.fcm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersFcmProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.fcm(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersFcmProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.fcm>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.fcm>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.fcm>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersFcmProviderIdMutationOptions<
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

export function getPostMessagingProvidersMailgunMutationKey() {
  return ['messaging', '/messaging/providers/mailgun', 'POST'] as const
}

export function getPostMessagingProvidersMailgunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.mailgun.post>[0]
      options?: Parameters<typeof client.messaging.providers.mailgun.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersMailgunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.mailgun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersMailgun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.mailgun.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.mailgun.post>[0]
          options?: Parameters<typeof client.messaging.providers.mailgun.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersMailgunMutationOptions<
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

export function getPatchMessagingProvidersMailgunProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/mailgun/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersMailgunProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.mailgun>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersMailgunProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.mailgun(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersMailgunProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.mailgun>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.mailgun>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.mailgun>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersMailgunProviderIdMutationOptions<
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

export function getPostMessagingProvidersMsg91MutationKey() {
  return ['messaging', '/messaging/providers/msg91', 'POST'] as const
}

export function getPostMessagingProvidersMsg91MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.msg91.post>[0]
      options?: Parameters<typeof client.messaging.providers.msg91.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersMsg91MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.msg91.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersMsg91<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.msg91.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.msg91.post>[0]
          options?: Parameters<typeof client.messaging.providers.msg91.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersMsg91MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersMsg91ProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/msg91/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersMsg91ProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.msg91>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersMsg91ProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.msg91(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersMsg91ProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.msg91>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.msg91>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.msg91>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersMsg91ProviderIdMutationOptions<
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

export function getPostMessagingProvidersSendgridMutationKey() {
  return ['messaging', '/messaging/providers/sendgrid', 'POST'] as const
}

export function getPostMessagingProvidersSendgridMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.sendgrid.post>[0]
      options?: Parameters<typeof client.messaging.providers.sendgrid.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersSendgridMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.sendgrid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersSendgrid<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.sendgrid.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.sendgrid.post>[0]
          options?: Parameters<typeof client.messaging.providers.sendgrid.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersSendgridMutationOptions<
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

export function getPatchMessagingProvidersSendgridProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/sendgrid/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersSendgridProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.sendgrid>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersSendgridProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.sendgrid(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersSendgridProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.sendgrid>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.sendgrid>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersSendgridProviderIdMutationOptions<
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

export function getPostMessagingProvidersSmtpMutationKey() {
  return ['messaging', '/messaging/providers/smtp', 'POST'] as const
}

export function getPostMessagingProvidersSmtpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.smtp.post>[0]
      options?: Parameters<typeof client.messaging.providers.smtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersSmtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.smtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersSmtp<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.smtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.smtp.post>[0]
          options?: Parameters<typeof client.messaging.providers.smtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersSmtpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersSmtpProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/smtp/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersSmtpProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.smtp>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersSmtpProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.smtp(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersSmtpProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.smtp>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.smtp>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.smtp>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersSmtpProviderIdMutationOptions<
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

export function getPostMessagingProvidersTelesignMutationKey() {
  return ['messaging', '/messaging/providers/telesign', 'POST'] as const
}

export function getPostMessagingProvidersTelesignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.telesign.post>[0]
      options?: Parameters<typeof client.messaging.providers.telesign.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersTelesignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.telesign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersTelesign<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.telesign.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.telesign.post>[0]
          options?: Parameters<typeof client.messaging.providers.telesign.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersTelesignMutationOptions<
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

export function getPatchMessagingProvidersTelesignProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/telesign/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersTelesignProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.telesign>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersTelesignProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.telesign(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersTelesignProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.telesign>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.telesign>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.telesign>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersTelesignProviderIdMutationOptions<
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

export function getPostMessagingProvidersTextmagicMutationKey() {
  return ['messaging', '/messaging/providers/textmagic', 'POST'] as const
}

export function getPostMessagingProvidersTextmagicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.textmagic.post>[0]
      options?: Parameters<typeof client.messaging.providers.textmagic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersTextmagicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.textmagic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersTextmagic<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.textmagic.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.textmagic.post>[0]
          options?: Parameters<typeof client.messaging.providers.textmagic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersTextmagicMutationOptions<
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

export function getPatchMessagingProvidersTextmagicProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/textmagic/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersTextmagicProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.textmagic>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersTextmagicProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers
        .textmagic(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersTextmagicProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.textmagic>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersTextmagicProviderIdMutationOptions<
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

export function getPostMessagingProvidersTwilioMutationKey() {
  return ['messaging', '/messaging/providers/twilio', 'POST'] as const
}

export function getPostMessagingProvidersTwilioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.twilio.post>[0]
      options?: Parameters<typeof client.messaging.providers.twilio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersTwilioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.twilio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersTwilio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.twilio.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.twilio.post>[0]
          options?: Parameters<typeof client.messaging.providers.twilio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersTwilioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersTwilioProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/twilio/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersTwilioProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.twilio>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersTwilioProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.twilio(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersTwilioProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.twilio>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.twilio>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.twilio>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersTwilioProviderIdMutationOptions<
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

export function getPostMessagingProvidersVonageMutationKey() {
  return ['messaging', '/messaging/providers/vonage', 'POST'] as const
}

export function getPostMessagingProvidersVonageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.providers.vonage.post>[0]
      options?: Parameters<typeof client.messaging.providers.vonage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingProvidersVonageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.vonage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingProvidersVonage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.messaging.providers.vonage.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.providers.vonage.post>[0]
          options?: Parameters<typeof client.messaging.providers.vonage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingProvidersVonageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMessagingProvidersVonageProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/vonage/{providerId}', 'PATCH'] as const
}

export function getPatchMessagingProvidersVonageProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers.vonage>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingProvidersVonageProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers.vonage(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingProvidersVonageProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers.vonage>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers.vonage>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers.vonage>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingProvidersVonageProviderIdMutationOptions<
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

export function getMessagingProvidersProviderIdQueryKey(
  params: Parameters<typeof client.messaging.providers>[0],
) {
  return ['messaging', '/messaging/providers/{providerId}', params] as const
}

export function getMessagingProvidersProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProvidersProviderIdQueryKey>
  >({
    queryKey: getMessagingProvidersProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingProvidersProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersProviderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingProvidersProviderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMessagingProvidersProviderIdMutationKey() {
  return ['messaging', '/messaging/providers/{providerId}', 'DELETE'] as const
}

export function getDeleteMessagingProvidersProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingProvidersProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingProvidersProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.providers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagingProvidersProviderIdMutationOptions<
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

export function getMessagingProvidersProviderIdLogsQueryKey(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/providers/{providerId}/logs', params, keyArgs] as const
}

export function getMessagingProvidersProviderIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingProvidersProviderIdLogsQueryKey>
  >({
    queryKey: getMessagingProvidersProviderIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .providers(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingProvidersProviderIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersProviderIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingProvidersProviderIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingProvidersProviderIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.providers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingProvidersProviderIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingProvidersProviderIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagingSubscribersSubscriberIdLogsQueryKey(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/subscribers/{subscriberId}/logs', params, keyArgs] as const
}

export function getMessagingSubscribersSubscriberIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingSubscribersSubscriberIdLogsQueryKey>
  >({
    queryKey: getMessagingSubscribersSubscriberIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .subscribers(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingSubscribersSubscriberIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingSubscribersSubscriberIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingSubscribersSubscriberIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingSubscribersSubscriberIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.subscribers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingSubscribersSubscriberIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingSubscribersSubscriberIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagingTopicsQueryKey(
  options?: Parameters<typeof client.messaging.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics', keyArgs] as const
}

export function getMessagingTopicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(options?: Parameters<typeof client.messaging.topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingTopicsQueryKey>
  >({
    queryKey: getMessagingTopicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingTopics<
  TData = Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMessagingTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMessagingTopics<
  TData = Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMessagingTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMessagingTopicsMutationKey() {
  return ['messaging', '/messaging/topics', 'POST'] as const
}

export function getPostMessagingTopicsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messaging.topics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messaging.topics.post>[0]
      options?: Parameters<typeof client.messaging.topics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messaging.topics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messaging.topics.post>[0]
          options?: Parameters<typeof client.messaging.topics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingTopicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMessagingTopicsTopicIdQueryKey(
  params: Parameters<typeof client.messaging.topics>[0],
) {
  return ['messaging', '/messaging/topics/{topicId}', params] as const
}

export function getMessagingTopicsTopicIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingTopicsTopicIdQueryKey>
  >({
    queryKey: getMessagingTopicsTopicIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .topics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingTopicsTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingTopicsTopicIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingTopicsTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingTopicsTopicIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMessagingTopicsTopicIdMutationKey() {
  return ['messaging', '/messaging/topics/{topicId}', 'DELETE'] as const
}

export function getDeleteMessagingTopicsTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingTopicsTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.topics(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.topics>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMessagingTopicsTopicIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMessagingTopicsTopicIdMutationKey() {
  return ['messaging', '/messaging/topics/{topicId}', 'PATCH'] as const
}

export function getPatchMessagingTopicsTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagingTopicsTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.topics(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMessagingTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.topics>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMessagingTopicsTopicIdMutationOptions<TError, TOnMutateResult>(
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

export function getMessagingTopicsTopicIdLogsQueryKey(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/logs', params, keyArgs] as const
}

export function getMessagingTopicsTopicIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingTopicsTopicIdLogsQueryKey>
  >({
    queryKey: getMessagingTopicsTopicIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .topics(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingTopicsTopicIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingTopicsTopicIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingTopicsTopicIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingTopicsTopicIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMessagingTopicsTopicIdSubscribersQueryKey(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/subscribers', params, keyArgs] as const
}

export function getMessagingTopicsTopicIdSubscribersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingTopicsTopicIdSubscribersQueryKey>
  >({
    queryKey: getMessagingTopicsTopicIdSubscribersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .topics(params)
        .subscribers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingTopicsTopicIdSubscribers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdSubscribersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingTopicsTopicIdSubscribersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingTopicsTopicIdSubscribers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdSubscribersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingTopicsTopicIdSubscribersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMessagingTopicsTopicIdSubscribersMutationKey() {
  return ['messaging', '/messaging/topics/{topicId}/subscribers', 'POST'] as const
}

export function getPostMessagingTopicsTopicIdSubscribersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messaging.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagingTopicsTopicIdSubscribersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging.topics(params).subscribers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessagingTopicsTopicIdSubscribers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagingTopicsTopicIdSubscribersMutationOptions<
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

export function getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
) {
  return [
    'messaging',
    '/messaging/topics/{topicId}/subscribers/{subscriberId}',
    params,
    params2,
  ] as const
}

export function getMessagingTopicsTopicIdSubscribersSubscriberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey>
  >({
    queryKey: getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messaging
        .topics(params)
        .subscribers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMessagingTopicsTopicIdSubscribersSubscriberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMessagingTopicsTopicIdSubscribersSubscriberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMessagingTopicsTopicIdSubscribersSubscriberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMessagingTopicsTopicIdSubscribersSubscriberIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdMutationKey() {
  return ['messaging', '/messaging/topics/{topicId}/subscribers/{subscriberId}', 'DELETE'] as const
}

export function getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messaging
        .topics(params)
        .subscribers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMessagingTopicsTopicIdSubscribersSubscriberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.messaging.topics>[0],
  params2: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['delete']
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
  const mutationDefaults = getDeleteMessagingTopicsTopicIdSubscribersSubscriberIdMutationOptions<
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

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesMutationKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function getPostSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sites.post>[0]
          options?: Parameters<typeof client.sites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesFrameworksQueryKey() {
  return ['sites', '/sites/frameworks'] as const
}

export function getSitesFrameworksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.frameworks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesFrameworksQueryKey>
  >({
    queryKey: getSitesFrameworksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.frameworks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSitesFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesFrameworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesFrameworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesFrameworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesFrameworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSpecificationsQueryKey() {
  return ['sites', '/sites/specifications'] as const
}

export function getSitesSpecificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sites.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.specifications.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.specifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.specifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSpecificationsQueryKey>
  >({
    queryKey: getSitesSpecificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.specifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSpecifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.sites.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.specifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sites.specifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSpecificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSpecificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSpecifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.sites.specifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.specifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sites.specifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSpecificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSpecificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSiteIdQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{siteId}', params] as const
}

export function getSitesSiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdQueryKey>
  >({
    queryKey: getSitesSiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSitesSiteIdMutationKey() {
  return ['sites', '/sites/{siteId}', 'PUT'] as const
}

export function getPutSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdMutationKey() {
  return ['sites', '/sites/{siteId}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSitesSiteIdDeploymentMutationKey() {
  return ['sites', '/sites/{siteId}/deployment', 'PATCH'] as const
}

export function getPatchSitesSiteIdDeploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdDeploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteIdDeployment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployment']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['deployment']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSitesSiteIdDeploymentMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDeploymentsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/deployments', params, keyArgs] as const
}

export function getSitesSiteIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeploymentsQueryKey>
  >({
    queryKey: getSitesSiteIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdDeploymentsMutationKey() {
  return ['sites', '/sites/{siteId}/deployments', 'POST'] as const
}

export function getPostSitesSiteIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['deployments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDeploymentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostSitesSiteIdDeploymentsDuplicateMutationKey() {
  return ['sites', '/sites/{siteId}/deployments/duplicate', 'POST'] as const
}

export function getPostSitesSiteIdDeploymentsDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploymentsDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployments.duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeploymentsDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.sites>['deployments']['duplicate']['post']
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
  const mutationDefaults = getPostSitesSiteIdDeploymentsDuplicateMutationOptions<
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

export function getPostSitesSiteIdDeploymentsTemplateMutationKey() {
  return ['sites', '/sites/{siteId}/deployments/template', 'POST'] as const
}

export function getPostSitesSiteIdDeploymentsTemplateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploymentsTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployments.template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeploymentsTemplate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['template']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deployments']['template']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.sites>['deployments']['template']['post']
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
  const mutationDefaults = getPostSitesSiteIdDeploymentsTemplateMutationOptions<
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

export function getPostSitesSiteIdDeploymentsVcsMutationKey() {
  return ['sites', '/sites/{siteId}/deployments/vcs', 'POST'] as const
}

export function getPostSitesSiteIdDeploymentsVcsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdDeploymentsVcsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployments.vcs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdDeploymentsVcs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['vcs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['deployments']['vcs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdDeploymentsVcsMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
) {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}', params, params2] as const
}

export function getSitesSiteIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getSitesSiteIdDeploymentsDeploymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdDeploymentsDeploymentIdMutationKey() {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).deployments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdDeploymentsDeploymentIdMutationOptions<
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

export function getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{siteId}/deployments/{deploymentId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSitesSiteIdDeploymentsDeploymentIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey>
  >({
    queryKey: getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .deployments(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdDeploymentsDeploymentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdDeploymentsDeploymentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdDeploymentsDeploymentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdDeploymentsDeploymentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSitesSiteIdDeploymentsDeploymentIdStatusMutationKey() {
  return ['sites', '/sites/{siteId}/deployments/{deploymentId}/status', 'PATCH'] as const
}

export function getPatchSitesSiteIdDeploymentsDeploymentIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdDeploymentsDeploymentIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sites(params)
        .deployments(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteIdDeploymentsDeploymentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['deployments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['deployments']>['status']['patch']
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
  const mutationDefaults = getPatchSitesSiteIdDeploymentsDeploymentIdStatusMutationOptions<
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

export function getSitesSiteIdLogsQueryKey(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/logs', params, keyArgs] as const
}

export function getSitesSiteIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdLogsQueryKey>
  >({
    queryKey: getSitesSiteIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSitesSiteIdLogsLogIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
) {
  return ['sites', '/sites/{siteId}/logs/{logId}', params, params2] as const
}

export function getSitesSiteIdLogsLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdLogsLogIdQueryKey>
  >({
    queryKey: getSitesSiteIdLogsLogIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .logs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdLogsLogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdLogsLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdLogsLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdLogsLogIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSitesSiteIdLogsLogIdMutationKey() {
  return ['sites', '/sites/{siteId}/logs/{logId}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdLogsLogIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdLogsLogIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).logs(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdLogsLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['logs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdLogsLogIdMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdVariablesQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{siteId}/variables', params] as const
}

export function getSitesSiteIdVariablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdVariablesQueryKey>
  >({
    queryKey: getSitesSiteIdVariablesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdVariablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSitesSiteIdVariablesMutationKey() {
  return ['sites', '/sites/{siteId}/variables', 'POST'] as const
}

export function getPostSitesSiteIdVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesSiteIdVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSitesSiteIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['variables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['variables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesSiteIdVariablesMutationOptions<TError, TOnMutateResult>(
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

export function getSitesSiteIdVariablesVariableIdQueryKey(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
) {
  return ['sites', '/sites/{siteId}/variables/{variableId}', params, params2] as const
}

export function getSitesSiteIdVariablesVariableIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdVariablesVariableIdQueryKey>
  >({
    queryKey: getSitesSiteIdVariablesVariableIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .variables(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdVariablesVariableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdVariablesVariableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSitesSiteIdVariablesVariableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdVariablesVariableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdVariablesVariableIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSitesSiteIdVariablesVariableIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdVariablesVariableIdMutationKey() {
  return ['sites', '/sites/{siteId}/variables/{variableId}', 'PUT'] as const
}

export function getPutSitesSiteIdVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).variables(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdVariablesVariableIdMutationOptions<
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

export function getDeleteSitesSiteIdVariablesVariableIdMutationKey() {
  return ['sites', '/sites/{siteId}/variables/{variableId}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).variables(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteIdVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  params2: Parameters<ReturnType<typeof client.sites>['variables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sites>['variables']>['delete']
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
  const mutationDefaults = getDeleteSitesSiteIdVariablesVariableIdMutationOptions<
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

export function getStorageBucketsQueryKey(
  options?: Parameters<typeof client.storage.buckets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage', '/storage/buckets', keyArgs] as const
}

export function getStorageBucketsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(options?: Parameters<typeof client.storage.buckets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsQueryKey>
  >({
    queryKey: getStorageBucketsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStorageBucketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStorageBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStorageBucketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStorageBucketsMutationKey() {
  return ['storage', '/storage/buckets', 'POST'] as const
}

export function getPostStorageBucketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.storage.buckets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.storage.buckets.post>[0]
      options?: Parameters<typeof client.storage.buckets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorageBucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage.buckets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStorageBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.storage.buckets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.storage.buckets.post>[0]
          options?: Parameters<typeof client.storage.buckets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStorageBucketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStorageBucketsBucketIdQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
) {
  return ['storage', '/storage/buckets/{bucketId}', params] as const
}

export function getStorageBucketsBucketIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutStorageBucketsBucketIdMutationKey() {
  return ['storage', '/storage/buckets/{bucketId}', 'PUT'] as const
}

export function getPutStorageBucketsBucketIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.storage.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.storage.buckets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.storage.buckets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStorageBucketsBucketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage.buckets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.storage.buckets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.storage.buckets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStorageBucketsBucketIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteStorageBucketsBucketIdMutationKey() {
  return ['storage', '/storage/buckets/{bucketId}', 'DELETE'] as const
}

export function getDeleteStorageBucketsBucketIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.storage.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStorageBucketsBucketIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage.buckets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStorageBucketsBucketId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.storage.buckets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStorageBucketsBucketIdMutationOptions<TError, TOnMutateResult>(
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

export function getStorageBucketsBucketIdFilesQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage', '/storage/buckets/{bucketId}/files', params, keyArgs] as const
}

export function getStorageBucketsBucketIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdFilesQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStorageBucketsBucketIdFilesMutationKey() {
  return ['storage', '/storage/buckets/{bucketId}/files', 'POST'] as const
}

export function getPostStorageBucketsBucketIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.storage.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorageBucketsBucketIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage.buckets(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStorageBucketsBucketIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStorageBucketsBucketIdFilesMutationOptions<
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

export function getStorageBucketsBucketIdFilesFileIdQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
) {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', params, params2] as const
}

export function getStorageBucketsBucketIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdFilesFileIdQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutStorageBucketsBucketIdFilesFileIdMutationKey() {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', 'PUT'] as const
}

export function getPutStorageBucketsBucketIdFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStorageBucketsBucketIdFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage.buckets(params).files(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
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
  const mutationDefaults = getPutStorageBucketsBucketIdFilesFileIdMutationOptions<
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

export function getDeleteStorageBucketsBucketIdFilesFileIdMutationKey() {
  return ['storage', '/storage/buckets/{bucketId}/files/{fileId}', 'DELETE'] as const
}

export function getDeleteStorageBucketsBucketIdFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStorageBucketsBucketIdFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStorageBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.storage.buckets>['files']>['delete']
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
  const mutationDefaults = getDeleteStorageBucketsBucketIdFilesFileIdMutationOptions<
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

export function getStorageBucketsBucketIdFilesFileIdDownloadQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/download',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdFilesFileIdDownloadQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdFilesFileIdDownloadQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketIdFilesFileIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketIdFilesFileIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStorageBucketsBucketIdFilesFileIdPreviewQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/preview',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdPreviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdFilesFileIdPreviewQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdFilesFileIdPreviewQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files(params2)
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketIdFilesFileIdPreview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdPreviewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketIdFilesFileIdPreview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdPreviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdPreviewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStorageBucketsBucketIdFilesFileIdViewQueryKey(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/view',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdViewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorageBucketsBucketIdFilesFileIdViewQueryKey>
  >({
    queryKey: getStorageBucketsBucketIdFilesFileIdViewQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.storage
        .buckets(params)
        .files(params2)
        .view.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStorageBucketsBucketIdFilesFileIdView<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdViewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStorageBucketsBucketIdFilesFileIdView<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.storage.buckets>[0],
  params2: Parameters<ReturnType<typeof client.storage.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorageBucketsBucketIdFilesFileIdViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStorageBucketsBucketIdFilesFileIdViewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTeamsMutationKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function getPostTeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.teams.post>[0]
          options?: Parameters<typeof client.teams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsTeamIdQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}', params] as const
}

export function getTeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdQueryKey>
  >({
    queryKey: getTeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTeamsTeamIdMutationKey() {
  return ['teams', '/teams/{teamId}', 'PUT'] as const
}

export function getPutTeamsTeamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['put']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTeamsTeamIdMutationKey() {
  return ['teams', '/teams/{teamId}', 'DELETE'] as const
}

export function getDeleteTeamsTeamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamsTeamIdMembershipsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamId}/memberships', params, keyArgs] as const
}

export function getTeamsTeamIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
  >({
    queryKey: getTeamsTeamIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTeamsTeamIdMembershipsMutationKey() {
  return ['teams', '/teams/{teamId}/memberships', 'POST'] as const
}

export function getPostTeamsTeamIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTeamsTeamIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTeamsTeamIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['memberships']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTeamsTeamIdMembershipsMutationOptions<TError, TOnMutateResult>(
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

export function getTeamsTeamIdMembershipsMembershipIdQueryKey(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', params, params2] as const
}

export function getTeamsTeamIdMembershipsMembershipIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdMembershipsMembershipIdQueryKey>
  >({
    queryKey: getTeamsTeamIdMembershipsMembershipIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .memberships(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdMembershipsMembershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsMembershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTeamsTeamIdMembershipsMembershipIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdMembershipsMembershipId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdMembershipsMembershipIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeamsTeamIdMembershipsMembershipIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTeamsTeamIdMembershipsMembershipIdMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', 'DELETE'] as const
}

export function getDeleteTeamsTeamIdMembershipsMembershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTeamsTeamIdMembershipsMembershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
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
  const mutationDefaults = getDeleteTeamsTeamIdMembershipsMembershipIdMutationOptions<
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

export function getPatchTeamsTeamIdMembershipsMembershipIdMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}', 'PATCH'] as const
}

export function getPatchTeamsTeamIdMembershipsMembershipIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTeamsTeamIdMembershipsMembershipIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).memberships(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTeamsTeamIdMembershipsMembershipId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']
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
  const mutationDefaults = getPatchTeamsTeamIdMembershipsMembershipIdMutationOptions<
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

export function getPatchTeamsTeamIdMembershipsMembershipIdStatusMutationKey() {
  return ['teams', '/teams/{teamId}/memberships/{membershipId}/status', 'PATCH'] as const
}

export function getPatchTeamsTeamIdMembershipsMembershipIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTeamsTeamIdMembershipsMembershipIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .teams(params)
        .memberships(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTeamsTeamIdMembershipsMembershipIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  params2: Parameters<ReturnType<typeof client.teams>['memberships']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.teams>['memberships']>['status']['patch']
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
  const mutationDefaults = getPatchTeamsTeamIdMembershipsMembershipIdStatusMutationOptions<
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

export function getTeamsTeamIdPrefsQueryKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{teamId}/prefs', params] as const
}

export function getTeamsTeamIdPrefsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIdPrefsQueryKey>
  >({
    queryKey: getTeamsTeamIdPrefsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .prefs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeamsTeamIdPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeamsTeamIdPrefsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamsTeamIdPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsTeamIdPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeamsTeamIdPrefsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTeamsTeamIdPrefsMutationKey() {
  return ['teams', '/teams/{teamId}/prefs', 'PUT'] as const
}

export function getPutTeamsTeamIdPrefsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[0]
      options?: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTeamsTeamIdPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.teams(params).prefs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[0]
          options?: Parameters<ReturnType<typeof client.teams>['prefs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTeamsTeamIdPrefsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTokensBucketsBucketIdFilesFileIdQueryKey(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tokens', '/tokens/buckets/{bucketId}/files/{fileId}', params, params2, keyArgs] as const
}

export function getTokensBucketsBucketIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTokensBucketsBucketIdFilesFileIdQueryKey>
  >({
    queryKey: getTokensBucketsBucketIdFilesFileIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tokens
        .buckets(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensBucketsBucketIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensBucketsBucketIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTokensBucketsBucketIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTokensBucketsBucketIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensBucketsBucketIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTokensBucketsBucketIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTokensBucketsBucketIdFilesFileIdMutationKey() {
  return ['tokens', '/tokens/buckets/{bucketId}/files/{fileId}', 'POST'] as const
}

export function getPostTokensBucketsBucketIdFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokensBucketsBucketIdFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens.buckets(params).files(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTokensBucketsBucketIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens.buckets>[0],
  params2: Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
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
  const mutationDefaults = getPostTokensBucketsBucketIdFilesFileIdMutationOptions<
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

export function getTokensTokenIdQueryKey(params: Parameters<typeof client.tokens>[0]) {
  return ['tokens', '/tokens/{tokenId}', params] as const
}

export function getTokensTokenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokensTokenIdQueryKey>
  >({
    queryKey: getTokensTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tokens(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokensTokenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokensTokenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokensTokenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTokensTokenIdMutationKey() {
  return ['tokens', '/tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteTokensTokenIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tokens>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tokens>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTokensTokenIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTokensTokenIdMutationKey() {
  return ['tokens', '/tokens/{tokenId}', 'PATCH'] as const
}

export function getPatchTokensTokenIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tokens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tokens>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tokens>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokens(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tokens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tokens>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tokens>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTokensTokenIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersArgon2MutationKey() {
  return ['users', '/users/argon2', 'POST'] as const
}

export function getPostUsersArgon2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.argon2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.argon2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.argon2.post>[0]
      options?: Parameters<typeof client.users.argon2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersArgon2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.argon2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersArgon2<
  TError = Exclude<Awaited<ReturnType<typeof client.users.argon2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.argon2.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.argon2.post>[0]
          options?: Parameters<typeof client.users.argon2.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersArgon2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersBcryptMutationKey() {
  return ['users', '/users/bcrypt', 'POST'] as const
}

export function getPostUsersBcryptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.bcrypt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.bcrypt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.bcrypt.post>[0]
      options?: Parameters<typeof client.users.bcrypt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersBcryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.bcrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersBcrypt<
  TError = Exclude<Awaited<ReturnType<typeof client.users.bcrypt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.bcrypt.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.bcrypt.post>[0]
          options?: Parameters<typeof client.users.bcrypt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersBcryptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdentitiesQueryKey(
  options?: Parameters<typeof client.users.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/identities', keyArgs] as const
}

export function getUsersIdentitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(options?: Parameters<typeof client.users.identities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdentitiesQueryKey>
  >({
    queryKey: getUsersIdentitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersIdentitiesIdentityIdMutationKey() {
  return ['users', '/users/identities/{identityId}', 'DELETE'] as const
}

export function getDeleteUsersIdentitiesIdentityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdentitiesIdentityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.identities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdentitiesIdentityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.identities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.identities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdentitiesIdentityIdMutationOptions<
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

export function getPostUsersMd5MutationKey() {
  return ['users', '/users/md5', 'POST'] as const
}

export function getPostUsersMd5MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.md5.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.md5.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.md5.post>[0]
      options?: Parameters<typeof client.users.md5.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMd5MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.md5.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersMd5<
  TError = Exclude<Awaited<ReturnType<typeof client.users.md5.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.md5.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.md5.post>[0]
          options?: Parameters<typeof client.users.md5.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMd5MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersPhpassMutationKey() {
  return ['users', '/users/phpass', 'POST'] as const
}

export function getPostUsersPhpassMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.phpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.phpass.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.phpass.post>[0]
      options?: Parameters<typeof client.users.phpass.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersPhpassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.phpass.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersPhpass<
  TError = Exclude<Awaited<ReturnType<typeof client.users.phpass.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.phpass.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.phpass.post>[0]
          options?: Parameters<typeof client.users.phpass.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersPhpassMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersScryptMutationKey() {
  return ['users', '/users/scrypt', 'POST'] as const
}

export function getPostUsersScryptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.scrypt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.scrypt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.scrypt.post>[0]
      options?: Parameters<typeof client.users.scrypt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersScryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.scrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersScrypt<
  TError = Exclude<Awaited<ReturnType<typeof client.users.scrypt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.scrypt.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.scrypt.post>[0]
          options?: Parameters<typeof client.users.scrypt.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersScryptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersScryptModifiedMutationKey() {
  return ['users', '/users/scrypt-modified', 'POST'] as const
}

export function getPostUsersScryptModifiedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['scrypt-modified']['post']>[0]
      options?: Parameters<(typeof client.users)['scrypt-modified']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersScryptModifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['scrypt-modified'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersScryptModified<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['scrypt-modified']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users)['scrypt-modified']['post']>[0]
          options?: Parameters<(typeof client.users)['scrypt-modified']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersScryptModifiedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersShaMutationKey() {
  return ['users', '/users/sha', 'POST'] as const
}

export function getPostUsersShaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.sha.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.sha.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.sha.post>[0]
      options?: Parameters<typeof client.users.sha.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersShaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.sha.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSha<
  TError = Exclude<Awaited<ReturnType<typeof client.users.sha.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.sha.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.sha.post>[0]
          options?: Parameters<typeof client.users.sha.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersShaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function getUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdQueryKey>
  >({
    queryKey: getUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdEmailMutationKey() {
  return ['users', '/users/{userId}/email', 'PATCH'] as const
}

export function getPatchUsersUserIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['email']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['email']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).email.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['email']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['email']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['email']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdJwtsMutationKey() {
  return ['users', '/users/{userId}/jwts', 'POST'] as const
}

export function getPostUsersUserIdJwtsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['jwts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['jwts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdJwtsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).jwts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdJwts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['jwts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['jwts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['jwts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdJwtsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersUserIdLabelsMutationKey() {
  return ['users', '/users/{userId}/labels', 'PUT'] as const
}

export function getPutUsersUserIdLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['labels']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['labels']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).labels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['labels']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['labels']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['labels']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdLabelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdLogsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/logs', params, keyArgs] as const
}

export function getUsersUserIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdLogsQueryKey>
  >({
    queryKey: getUsersUserIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserIdMembershipsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/memberships', params, keyArgs] as const
}

export function getUsersUserIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMembershipsQueryKey>
  >({
    queryKey: getUsersUserIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdMfaMutationKey() {
  return ['users', '/users/{userId}/mfa', 'PATCH'] as const
}

export function getPatchUsersUserIdMfaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).mfa.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdMfa<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['mfa']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMfaMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMfaAuthenticatorsTypeMutationKey() {
  return ['users', '/users/{userId}/mfa/authenticators/{type}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMfaAuthenticatorsTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['mfa']['authenticators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMfaAuthenticatorsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .mfa.authenticators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdMfaAuthenticatorsType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['mfa']['authenticators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['mfa']['authenticators']>['delete']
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
  const mutationDefaults = getDeleteUsersUserIdMfaAuthenticatorsTypeMutationOptions<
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

export function getUsersUserIdMfaFactorsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/mfa/factors', params] as const
}

export function getUsersUserIdMfaFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMfaFactorsQueryKey>
  >({
    queryKey: getUsersUserIdMfaFactorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .mfa.factors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdMfaFactors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdMfaFactorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdMfaFactors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdMfaFactorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersUserIdMfaRecoveryCodesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/mfa/recovery-codes', params] as const
}

export function getUsersUserIdMfaRecoveryCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdMfaRecoveryCodesQueryKey>
  >({
    queryKey: getUsersUserIdMfaRecoveryCodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .mfa['recovery-codes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdMfaRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMfaRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdMfaRecoveryCodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdMfaRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdMfaRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdMfaRecoveryCodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersUserIdMfaRecoveryCodesMutationKey() {
  return ['users', '/users/{userId}/mfa/recovery-codes', 'PUT'] as const
}

export function getPutUsersUserIdMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIdMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).mfa['recovery-codes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIdMfaRecoveryCodesMutationOptions<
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

export function getPatchUsersUserIdMfaRecoveryCodesMutationKey() {
  return ['users', '/users/{userId}/mfa/recovery-codes', 'PATCH'] as const
}

export function getPatchUsersUserIdMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).mfa['recovery-codes'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdMfaRecoveryCodesMutationOptions<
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

export function getPatchUsersUserIdNameMutationKey() {
  return ['users', '/users/{userId}/name', 'PATCH'] as const
}

export function getPatchUsersUserIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['name']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['name']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).name.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['name']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['name']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['name']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdPasswordMutationKey() {
  return ['users', '/users/{userId}/password', 'PATCH'] as const
}

export function getPatchUsersUserIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['password']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['password']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['password']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['password']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['password']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdPasswordMutationOptions<TError, TOnMutateResult>(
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

export function getPatchUsersUserIdPhoneMutationKey() {
  return ['users', '/users/{userId}/phone', 'PATCH'] as const
}

export function getPatchUsersUserIdPhoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['phone']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['phone']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).phone.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdPhone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['phone']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['phone']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['phone']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdPhoneMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdPrefsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/prefs', params] as const
}

export function getUsersUserIdPrefsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPrefsQueryKey>
  >({
    queryKey: getUsersUserIdPrefsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .prefs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdPrefsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdPrefs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdPrefsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersUserIdPrefsMutationKey() {
  return ['users', '/users/{userId}/prefs', 'PATCH'] as const
}

export function getPatchUsersUserIdPrefsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).prefs.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdPrefs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['prefs']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdPrefsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdSessionsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}/sessions', params] as const
}

export function getUsersUserIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdSessionsQueryKey>
  >({
    queryKey: getUsersUserIdSessionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserIdSessionsMutationKey() {
  return ['users', '/users/{userId}/sessions', 'POST'] as const
}

export function getPostUsersUserIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdSessionsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdSessionsMutationKey() {
  return ['users', '/users/{userId}/sessions', 'DELETE'] as const
}

export function getDeleteUsersUserIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['sessions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdSessionsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteUsersUserIdSessionsSessionIdMutationKey() {
  return ['users', '/users/{userId}/sessions/{sessionId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['sessions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).sessions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['sessions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdSessionsSessionIdMutationOptions<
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

export function getPatchUsersUserIdStatusMutationKey() {
  return ['users', '/users/{userId}/status', 'PATCH'] as const
}

export function getPatchUsersUserIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['status']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['status']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['status']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdStatusMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdTargetsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/targets', params, keyArgs] as const
}

export function getUsersUserIdTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTargetsQueryKey>
  >({
    queryKey: getUsersUserIdTargetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIdTargetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserIdTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIdTargetsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersUserIdTargetsMutationKey() {
  return ['users', '/users/{userId}/targets', 'POST'] as const
}

export function getPostUsersUserIdTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['targets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['targets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['targets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['targets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['targets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdTargetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIdTargetsTargetIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
) {
  return ['users', '/users/{userId}/targets/{targetId}', params, params2] as const
}

export function getUsersUserIdTargetsTargetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdTargetsTargetIdQueryKey>
  >({
    queryKey: getUsersUserIdTargetsTargetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .targets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserIdTargetsTargetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTargetsTargetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserIdTargetsTargetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserIdTargetsTargetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIdTargetsTargetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserIdTargetsTargetIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdTargetsTargetIdMutationKey() {
  return ['users', '/users/{userId}/targets/{targetId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdTargetsTargetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdTargetsTargetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).targets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdTargetsTargetIdMutationOptions<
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

export function getPatchUsersUserIdTargetsTargetIdMutationKey() {
  return ['users', '/users/{userId}/targets/{targetId}', 'PATCH'] as const
}

export function getPatchUsersUserIdTargetsTargetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdTargetsTargetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).targets(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdTargetsTargetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['targets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdTargetsTargetIdMutationOptions<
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

export function getPostUsersUserIdTokensMutationKey() {
  return ['users', '/users/{userId}/tokens', 'POST'] as const
}

export function getPostUsersUserIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdTokensMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIdVerificationMutationKey() {
  return ['users', '/users/{userId}/verification', 'PATCH'] as const
}

export function getPatchUsersUserIdVerificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['verification']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['verification']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).verification.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdVerification<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['verification']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['verification']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['verification']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdVerificationMutationOptions<TError, TOnMutateResult>(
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

export function getPatchUsersUserIdVerificationPhoneMutationKey() {
  return ['users', '/users/{userId}/verification/phone', 'PATCH'] as const
}

export function getPatchUsersUserIdVerificationPhoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIdVerificationPhoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).verification.phone.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserIdVerificationPhone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIdVerificationPhoneMutationOptions<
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
