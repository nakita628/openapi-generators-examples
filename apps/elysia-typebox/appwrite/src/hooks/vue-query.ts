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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.email.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.email.patch>[0]
            options?: Parameters<typeof client.account.email.patch>[1]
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

export function getAccountIdentitiesQueryOptions(
  options?: Parameters<typeof client.account.identities.get>[0],
) {
  return {
    queryKey: getAccountIdentitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.identities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.identities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountIdentitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.identities.get({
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

export function getDeleteAccountIdentitiesIdentityIdMutationKey() {
  return ['account', '/account/identities/{identityId}', 'DELETE'] as const
}

export function getDeleteAccountIdentitiesIdentityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.account.identities>[0]>) {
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
      const { data, error } = await client.account.identities(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.jwts.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.account.jwts.post>[0]
            options?: Parameters<typeof client.account.jwts.post>[1]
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

export function getAccountLogsQueryOptions(
  options?: Parameters<typeof client.account.logs.get>[0],
) {
  return {
    queryKey: getAccountLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountLogs<
  TData = Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.logs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.mfa.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.mfa.patch>[0]
            options?: Parameters<typeof client.account.mfa.patch>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>) {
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
      const { data, error } = await client.account.mfa
        .authenticators(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>) {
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
      const { data, error } = await client.account.mfa
        .authenticators(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>) {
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
      const { data, error } = await client.account.mfa
        .authenticators(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.mfa.authenticators>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getAccountMfaFactorsQueryOptions(
  options?: Parameters<typeof client.account.mfa.factors.get>[0],
) {
  return {
    queryKey: getAccountMfaFactorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.mfa.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.mfa.factors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountMfaFactorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.mfa.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountMfaFactorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.mfa.factors.get({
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

export function getAccountMfaRecoveryCodesQueryKey() {
  return ['account', '/account/mfa/recovery-codes'] as const
}

export function getAccountMfaRecoveryCodesQueryOptions(
  options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0],
) {
  return {
    queryKey: getAccountMfaRecoveryCodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.mfa['recovery-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.account.mfa)['recovery-codes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountMfaRecoveryCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.account.mfa)['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountMfaRecoveryCodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.mfa['recovery-codes'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.name.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.name.patch>[0]
            options?: Parameters<typeof client.account.name.patch>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.password.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.password.patch>[0]
            options?: Parameters<typeof client.account.password.patch>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.phone.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.phone.patch>[0]
            options?: Parameters<typeof client.account.phone.patch>[1]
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

export function getAccountPrefsQueryOptions(
  options?: Parameters<typeof client.account.prefs.get>[0],
) {
  return {
    queryKey: getAccountPrefsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.prefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.prefs.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountPrefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountPrefsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.prefs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.prefs.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.prefs.patch>[0]
            options?: Parameters<typeof client.account.prefs.patch>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.recovery.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.recovery.put>[0]
            options?: Parameters<typeof client.account.recovery.put>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.recovery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.recovery.post>[0]
            options?: Parameters<typeof client.account.recovery.post>[1]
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

export function getAccountSessionsQueryOptions(
  options?: Parameters<typeof client.account.sessions.get>[0],
) {
  return {
    queryKey: getAccountSessionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountSessions<
  TData = Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.sessions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.sessions.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountSessionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.sessions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountSessionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.sessions.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>,
) {
  return ['account', '/account/sessions/{sessionId}', toValue(params)] as const
}

export function getAccountSessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.account.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountSessionsSessionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountSessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountSessionsSessionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>) {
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
      const { data, error } = await client.account.sessions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>) {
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
      const { data, error } = await client.account.sessions(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.status.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.account.status.patch>[0]
            options?: Parameters<typeof client.account.status.patch>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.tokens.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/tokens/oauth2/{provider}', toValue(params), keyArgs] as const
}

export function getAccountTokensOauth2ProviderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.account.tokens.oauth2>[0]>,
  options?: Parameters<ReturnType<typeof client.account.tokens.oauth2>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountTokensOauth2ProviderQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.tokens
        .oauth2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.account.tokens.oauth2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.account.tokens.oauth2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountTokensOauth2ProviderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAccountTokensOauth2ProviderQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.tokens
          .oauth2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.browsers>[0]>,
  options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/browsers/{code}', toValue(params), keyArgs] as const
}

export function getAvatarsBrowsersCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.browsers>[0]>,
  options?: Parameters<ReturnType<typeof client.avatars.browsers>['get']>[0],
) {
  return {
    queryKey: computed(() => getAvatarsBrowsersCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars
        .browsers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.browsers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatars.browsers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvatarsBrowsersCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAvatarsBrowsersCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars
          .browsers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAvatarsCreditCardsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.avatars)['credit-cards']>[0]>,
  options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/credit-cards/{code}', toValue(params), keyArgs] as const
}

export function getAvatarsCreditCardsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.avatars)['credit-cards']>[0]>,
  options?: Parameters<ReturnType<(typeof client.avatars)['credit-cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAvatarsCreditCardsCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars['credit-cards'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.avatars)['credit-cards']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.avatars)['credit-cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvatarsCreditCardsCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAvatarsCreditCardsCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars['credit-cards'](toValue(params)).get({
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

export function getAvatarsFaviconQueryKey(
  options: Parameters<typeof client.avatars.favicon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/favicon', keyArgs] as const
}

export function getAvatarsFaviconQueryOptions(
  options: Parameters<typeof client.avatars.favicon.get>[0],
) {
  return {
    queryKey: getAvatarsFaviconQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars.favicon.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvatarsFavicon<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.favicon.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avatars.favicon.get>>, { error: null }>['data'],
          ReturnType<typeof getAvatarsFaviconQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.favicon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvatarsFaviconQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars.favicon.get({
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

export function getAvatarsFlagsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.flags>[0]>,
  options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/flags/{code}', toValue(params), keyArgs] as const
}

export function getAvatarsFlagsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.flags>[0]>,
  options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0],
) {
  return {
    queryKey: computed(() => getAvatarsFlagsCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars
        .flags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.avatars.flags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatars.flags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvatarsFlagsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatars.flags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAvatarsFlagsCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars
          .flags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAvatarsImageQueryKey(options: Parameters<typeof client.avatars.image.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/image', keyArgs] as const
}

export function getAvatarsImageQueryOptions(
  options: Parameters<typeof client.avatars.image.get>[0],
) {
  return {
    queryKey: getAvatarsImageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars.image.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvatarsImage<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.image.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avatars.image.get>>, { error: null }>['data'],
          ReturnType<typeof getAvatarsImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.image.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvatarsImageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars.image.get({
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

export function getAvatarsInitialsQueryKey(
  options?: Parameters<typeof client.avatars.initials.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/initials', keyArgs] as const
}

export function getAvatarsInitialsQueryOptions(
  options?: Parameters<typeof client.avatars.initials.get>[0],
) {
  return {
    queryKey: getAvatarsInitialsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars.initials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvatarsInitials<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.initials.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avatars.initials.get>>, { error: null }>['data'],
          ReturnType<typeof getAvatarsInitialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.avatars.initials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvatarsInitialsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars.initials.get({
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

export function getAvatarsQrQueryKey(options: Parameters<typeof client.avatars.qr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatars', '/avatars/qr', keyArgs] as const
}

export function getAvatarsQrQueryOptions(options: Parameters<typeof client.avatars.qr.get>[0]) {
  return {
    queryKey: getAvatarsQrQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatars.qr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAvatarsQr<
  TData = Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.avatars.qr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.avatars.qr.get>>, { error: null }>['data'],
          ReturnType<typeof getAvatarsQrQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.avatars.qr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAvatarsQrQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatars.qr.get({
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

export function getDatabasesQueryKey(options?: Parameters<typeof client.databases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases', keyArgs] as const
}

export function getDatabasesQueryOptions(options?: Parameters<typeof client.databases.get>[0]) {
  return {
    queryKey: getDatabasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabases<
  TData = Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.databases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.databases.get>>, { error: null }>['data'],
          ReturnType<typeof getDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.databases.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.databases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.databases.post>[0]
            options?: Parameters<typeof client.databases.post>[1]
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

export function getDatabasesDatabaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
) {
  return ['databases', '/databases/{databaseId}', toValue(params)] as const
}

export function getDatabasesDatabaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: Parameters<ReturnType<typeof client.databases>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasesDatabaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasesDatabaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDatabasesDatabaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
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
      const { data, error } = await client.databases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasesDatabaseId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.databases>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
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
      const { data, error } = await client.databases(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['databases', '/databases/{databaseId}/collections', toValue(params), keyArgs] as const
}

export function getDatabasesDatabaseIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: Parameters<ReturnType<typeof client.databases>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasesDatabaseIdCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.databases>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDatabasesDatabaseIdCollectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>) {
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
      const { data, error } = await client
        .databases(toValue(params))
        .collections.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.databases>['collections']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdAttributesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.boolean(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['boolean']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.datetime(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['datetime']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.email(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['email']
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
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['email']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['email']
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.enum(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['enum']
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
                    ReturnType<typeof client.databases>['collections']
                  >['attributes']['enum']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.float(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['float']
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
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['float']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['float']
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.integer(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['integer']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.ip(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['ip']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.string(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['string']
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
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['string']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['attributes']['string']
              >['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes.url(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']['url']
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
                    ReturnType<typeof client.databases>['collections']
                  >['attributes']['url']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/attributes/{key}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .attributes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .attributes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['attributes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['documents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdDocumentsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.databases>['collections']
                >['documents']['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/documents/{documentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .documents(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
    >[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .documents(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['documents']>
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .indexes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdIndexesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .indexes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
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
        .databases(toValue(params))
        .collections(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0]
  >,
) {
  return [
    'databases',
    '/databases/{databaseId}/collections/{collectionId}/indexes/{key}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .databases(toValue(params))
        .collections(toValue(params2))
        .indexes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .databases(toValue(params))
          .collections(toValue(params2))
          .indexes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0]
  >,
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
        .databases(toValue(params))
        .collections(toValue(params2))
        .indexes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.databases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.databases>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.databases>['collections']>['indexes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getFunctionsQueryOptions(options?: Parameters<typeof client.functions.get>[0]) {
  return {
    queryKey: getFunctionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFunctions<
  TData = Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.functions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.functions.get>>, { error: null }>['data'],
          ReturnType<typeof getFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFunctionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.functions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.functions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.functions.post>[0]
            options?: Parameters<typeof client.functions.post>[1]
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

export function getFunctionsRuntimesQueryOptions(
  options?: Parameters<typeof client.functions.runtimes.get>[0],
) {
  return {
    queryKey: getFunctionsRuntimesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.functions.runtimes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.functions.runtimes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.functions.runtimes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsRuntimesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.runtimes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFunctionsRuntimesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.functions.runtimes.get({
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

export function getFunctionsSpecificationsQueryKey() {
  return ['functions', '/functions/specifications'] as const
}

export function getFunctionsSpecificationsQueryOptions(
  options?: Parameters<typeof client.functions.specifications.get>[0],
) {
  return {
    queryKey: getFunctionsSpecificationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.functions.specifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.functions.specifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.functions.specifications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsSpecificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.functions.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFunctionsSpecificationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.functions.specifications.get({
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

export function getFunctionsFunctionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
) {
  return ['functions', '/functions/{functionId}', toValue(params)] as const
}

export function getFunctionsFunctionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFunctionsFunctionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFunctionsFunctionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client.functions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFunctionsFunctionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.functions>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client.functions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client
        .functions(toValue(params))
        .deployment.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/deployments', toValue(params), keyArgs] as const
}

export function getFunctionsFunctionIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFunctionsFunctionIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client
        .functions(toValue(params))
        .deployments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
        .functions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
        .functions(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client
        .functions(toValue(params))
        .deployments.vcs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['deployments']['vcs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.functions>['deployments']['vcs']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.functions>['deployments']['vcs']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
) {
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFunctionsFunctionIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFunctionsFunctionIdDeploymentsDeploymentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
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
        .functions(toValue(params))
        .deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'functions',
    '/functions/{functionId}/deployments/{deploymentId}/download',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .deployments(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.functions>['deployments']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFunctionsFunctionIdDeploymentsDeploymentIdDownloadQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .deployments(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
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
        .functions(toValue(params))
        .deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['functions', '/functions/{functionId}/executions', toValue(params), keyArgs] as const
}

export function getFunctionsFunctionIdExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['executions']['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdExecutionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['executions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdExecutionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFunctionsFunctionIdExecutionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client.functions(toValue(params)).executions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['executions']>[0]>,
) {
  return [
    'functions',
    '/functions/{functionId}/executions/{executionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFunctionsFunctionIdExecutionsExecutionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['executions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdExecutionsExecutionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .executions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['executions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['executions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdExecutionsExecutionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFunctionsFunctionIdExecutionsExecutionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .executions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['executions']>[0]>,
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
        .functions(toValue(params))
        .executions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['executions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
) {
  return ['functions', '/functions/{functionId}/variables', toValue(params)] as const
}

export function getFunctionsFunctionIdVariablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: Parameters<ReturnType<typeof client.functions>['variables']['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdVariablesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.functions>['variables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdVariablesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFunctionsFunctionIdVariablesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .variables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>) {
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
      const { data, error } = await client.functions(toValue(params)).variables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
) {
  return [
    'functions',
    '/functions/{functionId}/variables/{variableId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getFunctionsFunctionIdVariablesVariableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFunctionsFunctionIdVariablesVariableIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .functions(toValue(params))
        .variables(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFunctionsFunctionIdVariablesVariableIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFunctionsFunctionIdVariablesVariableIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .functions(toValue(params))
          .variables(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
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
      const { data, error } = await client
        .functions(toValue(params))
        .variables(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.functions>['variables']>['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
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
        .functions(toValue(params))
        .variables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.functions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.functions>['variables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.graphql.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.graphql.post>[0]
            options?: Parameters<typeof client.graphql.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.graphql.mutation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.graphql.mutation.post>[0]
            options?: Parameters<typeof client.graphql.mutation.post>[1]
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

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getHealthAntiVirusQueryKey() {
  return ['health', '/health/anti-virus'] as const
}

export function getHealthAntiVirusQueryOptions(
  options?: Parameters<(typeof client.health)['anti-virus']['get']>[0],
) {
  return {
    queryKey: getHealthAntiVirusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health['anti-virus'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.health)['anti-virus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthAntiVirusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health)['anti-virus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthAntiVirusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health['anti-virus'].get({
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

export function getHealthCacheQueryKey() {
  return ['health', '/health/cache'] as const
}

export function getHealthCacheQueryOptions(
  options?: Parameters<typeof client.health.cache.get>[0],
) {
  return {
    queryKey: getHealthCacheQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.cache.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthCache<
  TData = Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.cache.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.cache.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthCacheQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.cache.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthCacheQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.cache.get({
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

export function getHealthCertificateQueryKey(
  options?: Parameters<typeof client.health.certificate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/certificate', keyArgs] as const
}

export function getHealthCertificateQueryOptions(
  options?: Parameters<typeof client.health.certificate.get>[0],
) {
  return {
    queryKey: getHealthCertificateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.certificate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.certificate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthCertificateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.certificate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthCertificateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.certificate.get({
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

export function getHealthDbQueryKey() {
  return ['health', '/health/db'] as const
}

export function getHealthDbQueryOptions(options?: Parameters<typeof client.health.db.get>[0]) {
  return {
    queryKey: getHealthDbQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.db.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthDb<
  TData = Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.db.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.db.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthDbQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.db.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthDbQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.db.get({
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

export function getHealthPubsubQueryKey() {
  return ['health', '/health/pubsub'] as const
}

export function getHealthPubsubQueryOptions(
  options?: Parameters<typeof client.health.pubsub.get>[0],
) {
  return {
    queryKey: getHealthPubsubQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.pubsub.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthPubsub<
  TData = Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.pubsub.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.pubsub.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthPubsubQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.pubsub.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthPubsubQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.pubsub.get({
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

export function getHealthQueueBuildsQueryKey(
  options?: Parameters<typeof client.health.queue.builds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/builds', keyArgs] as const
}

export function getHealthQueueBuildsQueryOptions(
  options?: Parameters<typeof client.health.queue.builds.get>[0],
) {
  return {
    queryKey: getHealthQueueBuildsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.builds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.builds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueBuildsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.builds.get({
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

export function getHealthQueueCertificatesQueryKey(
  options?: Parameters<typeof client.health.queue.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/certificates', keyArgs] as const
}

export function getHealthQueueCertificatesQueryOptions(
  options?: Parameters<typeof client.health.queue.certificates.get>[0],
) {
  return {
    queryKey: getHealthQueueCertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.certificates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueCertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.certificates.get({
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

export function getHealthQueueDatabasesQueryKey(
  options?: Parameters<typeof client.health.queue.databases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/databases', keyArgs] as const
}

export function getHealthQueueDatabasesQueryOptions(
  options?: Parameters<typeof client.health.queue.databases.get>[0],
) {
  return {
    queryKey: getHealthQueueDatabasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.databases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.databases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.databases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.databases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueDatabasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.databases.get({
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

export function getHealthQueueDeletesQueryKey(
  options?: Parameters<typeof client.health.queue.deletes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/deletes', keyArgs] as const
}

export function getHealthQueueDeletesQueryOptions(
  options?: Parameters<typeof client.health.queue.deletes.get>[0],
) {
  return {
    queryKey: getHealthQueueDeletesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.deletes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.deletes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueDeletesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.deletes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueDeletesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.deletes.get({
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

export function getHealthQueueFailedNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.health.queue.failed>[0]>,
  options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/failed/{name}', toValue(params), keyArgs] as const
}

export function getHealthQueueFailedNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.health.queue.failed>[0]>,
  options?: Parameters<ReturnType<typeof client.health.queue.failed>['get']>[0],
) {
  return {
    queryKey: computed(() => getHealthQueueFailedNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue
        .failed(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.health.queue.failed>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.health.queue.failed>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueFailedNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getHealthQueueFailedNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue
          .failed(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getHealthQueueFunctionsQueryOptions(
  options?: Parameters<typeof client.health.queue.functions.get>[0],
) {
  return {
    queryKey: getHealthQueueFunctionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.functions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.functions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.functions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueFunctionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.functions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueFunctionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.functions.get({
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

export function getHealthQueueLogsQueryKey(
  options?: Parameters<typeof client.health.queue.logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/logs', keyArgs] as const
}

export function getHealthQueueLogsQueryOptions(
  options?: Parameters<typeof client.health.queue.logs.get>[0],
) {
  return {
    queryKey: getHealthQueueLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.logs.get({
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

export function getHealthQueueMailsQueryKey(
  options?: Parameters<typeof client.health.queue.mails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/mails', keyArgs] as const
}

export function getHealthQueueMailsQueryOptions(
  options?: Parameters<typeof client.health.queue.mails.get>[0],
) {
  return {
    queryKey: getHealthQueueMailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.mails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.mails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.mails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueMailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.mails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueMailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.mails.get({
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

export function getHealthQueueMessagingQueryKey(
  options?: Parameters<typeof client.health.queue.messaging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/messaging', keyArgs] as const
}

export function getHealthQueueMessagingQueryOptions(
  options?: Parameters<typeof client.health.queue.messaging.get>[0],
) {
  return {
    queryKey: getHealthQueueMessagingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.messaging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.messaging.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueMessagingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.messaging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueMessagingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.messaging.get({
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

export function getHealthQueueMigrationsQueryKey(
  options?: Parameters<typeof client.health.queue.migrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/migrations', keyArgs] as const
}

export function getHealthQueueMigrationsQueryOptions(
  options?: Parameters<typeof client.health.queue.migrations.get>[0],
) {
  return {
    queryKey: getHealthQueueMigrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.migrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.migrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueMigrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.migrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueMigrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.migrations.get({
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

export function getHealthQueueStatsResourcesQueryKey(
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-resources', keyArgs] as const
}

export function getHealthQueueStatsResourcesQueryOptions(
  options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0],
) {
  return {
    queryKey: getHealthQueueStatsResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue['stats-resources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.health.queue)['stats-resources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueStatsResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueStatsResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue['stats-resources'].get({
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

export function getHealthQueueStatsUsageQueryKey(
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/stats-usage', keyArgs] as const
}

export function getHealthQueueStatsUsageQueryOptions(
  options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0],
) {
  return {
    queryKey: getHealthQueueStatsUsageQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue['stats-usage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.health.queue)['stats-usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueStatsUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.health.queue)['stats-usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueStatsUsageQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue['stats-usage'].get({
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

export function getHealthQueueWebhooksQueryKey(
  options?: Parameters<typeof client.health.queue.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health/queue/webhooks', keyArgs] as const
}

export function getHealthQueueWebhooksQueryOptions(
  options?: Parameters<typeof client.health.queue.webhooks.get>[0],
) {
  return {
    queryKey: getHealthQueueWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.queue.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.queue.webhooks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthQueueWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.queue.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueueWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.queue.webhooks.get({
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

export function getHealthStorageQueryKey() {
  return ['health', '/health/storage'] as const
}

export function getHealthStorageQueryOptions(
  options?: Parameters<typeof client.health.storage.get>[0],
) {
  return {
    queryKey: getHealthStorageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.storage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthStorage<
  TData = Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.storage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.storage.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthStorageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthStorageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.storage.get({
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

export function getHealthStorageLocalQueryKey() {
  return ['health', '/health/storage/local'] as const
}

export function getHealthStorageLocalQueryOptions(
  options?: Parameters<typeof client.health.storage.local.get>[0],
) {
  return {
    queryKey: getHealthStorageLocalQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.storage.local.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.health.storage.local.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.health.storage.local.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHealthStorageLocalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.storage.local.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthStorageLocalQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.storage.local.get({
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

export function getHealthTimeQueryKey() {
  return ['health', '/health/time'] as const
}

export function getHealthTimeQueryOptions(options?: Parameters<typeof client.health.time.get>[0]) {
  return {
    queryKey: getHealthTimeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthTime<
  TData = Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.time.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthTimeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.time.get({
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

export function getLocaleQueryKey() {
  return ['locale', '/locale'] as const
}

export function getLocaleQueryOptions(options?: Parameters<typeof client.locale.get>[0]) {
  return {
    queryKey: getLocaleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocale<
  TData = Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.locale.get>>, { error: null }>['data'],
          ReturnType<typeof getLocaleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.get({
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

export function getLocaleCodesQueryKey() {
  return ['locale', '/locale/codes'] as const
}

export function getLocaleCodesQueryOptions(
  options?: Parameters<typeof client.locale.codes.get>[0],
) {
  return {
    queryKey: getLocaleCodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocaleCodes<
  TData = Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.locale.codes.get>>, { error: null }>['data'],
          ReturnType<typeof getLocaleCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleCodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.codes.get({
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

export function getLocaleContinentsQueryKey() {
  return ['locale', '/locale/continents'] as const
}

export function getLocaleContinentsQueryOptions(
  options?: Parameters<typeof client.locale.continents.get>[0],
) {
  return {
    queryKey: getLocaleContinentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.continents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locale.continents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locale.continents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocaleContinentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.continents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleContinentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.continents.get({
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

export function getLocaleCountriesQueryKey() {
  return ['locale', '/locale/countries'] as const
}

export function getLocaleCountriesQueryOptions(
  options?: Parameters<typeof client.locale.countries.get>[0],
) {
  return {
    queryKey: getLocaleCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocaleCountries<
  TData = Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.locale.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getLocaleCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.countries.get({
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

export function getLocaleCountriesEuQueryKey() {
  return ['locale', '/locale/countries/eu'] as const
}

export function getLocaleCountriesEuQueryOptions(
  options?: Parameters<typeof client.locale.countries.eu.get>[0],
) {
  return {
    queryKey: getLocaleCountriesEuQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.countries.eu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locale.countries.eu.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocaleCountriesEuQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.eu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleCountriesEuQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.countries.eu.get({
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

export function getLocaleCountriesPhonesQueryKey() {
  return ['locale', '/locale/countries/phones'] as const
}

export function getLocaleCountriesPhonesQueryOptions(
  options?: Parameters<typeof client.locale.countries.phones.get>[0],
) {
  return {
    queryKey: getLocaleCountriesPhonesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.countries.phones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locale.countries.phones.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocaleCountriesPhonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.countries.phones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleCountriesPhonesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.countries.phones.get({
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

export function getLocaleCurrenciesQueryKey() {
  return ['locale', '/locale/currencies'] as const
}

export function getLocaleCurrenciesQueryOptions(
  options?: Parameters<typeof client.locale.currencies.get>[0],
) {
  return {
    queryKey: getLocaleCurrenciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locale.currencies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locale.currencies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocaleCurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleCurrenciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.currencies.get({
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

export function getLocaleLanguagesQueryKey() {
  return ['locale', '/locale/languages'] as const
}

export function getLocaleLanguagesQueryOptions(
  options?: Parameters<typeof client.locale.languages.get>[0],
) {
  return {
    queryKey: getLocaleLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locale.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocaleLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locale.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.locale.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getLocaleLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locale.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocaleLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locale.languages.get({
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

export function getMessagingMessagesQueryKey(
  options?: Parameters<typeof client.messaging.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages', keyArgs] as const
}

export function getMessagingMessagesQueryOptions(
  options?: Parameters<typeof client.messaging.messages.get>[0],
) {
  return {
    queryKey: getMessagingMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging.messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging.messages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging.messages.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.email>[0]>) {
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
      const { data, error } = await client.messaging.messages
        .email(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.email>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.push>[0]>) {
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
      const { data, error } = await client.messaging.messages
        .push(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.push>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.sms>[0]>) {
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
      const { data, error } = await client.messaging.messages
        .sms(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages.sms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
) {
  return ['messaging', '/messaging/messages/{messageId}', toValue(params)] as const
}

export function getMessagingMessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingMessagesMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingMessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingMessagesMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>) {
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
      const { data, error } = await client.messaging.messages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/logs', toValue(params), keyArgs] as const
}

export function getMessagingMessagesMessageIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.messages>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingMessagesMessageIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .messages(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingMessagesMessageIdLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingMessagesMessageIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .messages(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingMessagesMessageIdTargetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/messages/{messageId}/targets', toValue(params), keyArgs] as const
}

export function getMessagingMessagesMessageIdTargetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.messages>['targets']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingMessagesMessageIdTargetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .messages(toValue(params))
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.messages>['targets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingMessagesMessageIdTargetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingMessagesMessageIdTargetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .messages(toValue(params))
          .targets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMessagingProvidersQueryOptions(
  options?: Parameters<typeof client.messaging.providers.get>[0],
) {
  return {
    queryKey: getMessagingProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.messaging.providers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging.providers.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.apns>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .apns(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.apns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.fcm>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .fcm(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.fcm>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.mailgun>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .mailgun(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.mailgun>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.msg91>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .msg91(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.msg91>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.sendgrid>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .sendgrid(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.sendgrid>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.smtp>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .smtp(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.smtp>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.telesign>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .telesign(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.telesign>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.textmagic>[0]>) {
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
        .textmagic(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.textmagic>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.providers.textmagic>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messaging.providers.textmagic>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.messaging.providers.textmagic>['patch']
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.twilio>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .twilio(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.twilio>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.vonage>[0]>) {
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
      const { data, error } = await client.messaging.providers
        .vonage(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers.vonage>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
) {
  return ['messaging', '/messaging/providers/{providerId}', toValue(params)] as const
}

export function getMessagingProvidersProviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.providers>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProvidersProviderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .providers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProvidersProviderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingProvidersProviderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .providers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>) {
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
      const { data, error } = await client.messaging
        .providers(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/providers/{providerId}/logs', toValue(params), keyArgs] as const
}

export function getMessagingProvidersProviderIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.providers>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingProvidersProviderIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .providers(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.providers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.providers>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingProvidersProviderIdLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingProvidersProviderIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .providers(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingSubscribersSubscriberIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.subscribers>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'messaging',
    '/messaging/subscribers/{subscriberId}/logs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMessagingSubscribersSubscriberIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.subscribers>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.subscribers>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingSubscribersSubscriberIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .subscribers(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.subscribers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.subscribers>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingSubscribersSubscriberIdLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMessagingSubscribersSubscriberIdLogsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .subscribers(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getMessagingTopicsQueryOptions(
  options?: Parameters<typeof client.messaging.topics.get>[0],
) {
  return {
    queryKey: getMessagingTopicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMessagingTopics<
  TData = Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messaging.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.messaging.topics.get>>, { error: null }>['data'],
          ReturnType<typeof getMessagingTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.messaging.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMessagingTopicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging.topics.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messaging.topics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messaging.topics.post>[0]
            options?: Parameters<typeof client.messaging.topics.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
) {
  return ['messaging', '/messaging/topics/{topicId}', toValue(params)] as const
}

export function getMessagingTopicsTopicIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.topics>['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingTopicsTopicIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .topics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingTopicsTopicIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingTopicsTopicIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .topics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>) {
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
      const { data, error } = await client.messaging.topics(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>) {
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
      const { data, error } = await client.messaging.topics(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/logs', toValue(params), keyArgs] as const
}

export function getMessagingTopicsTopicIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.topics>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingTopicsTopicIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .topics(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingTopicsTopicIdLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingTopicsTopicIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .topics(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMessagingTopicsTopicIdSubscribersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messaging', '/messaging/topics/{topicId}/subscribers', toValue(params), keyArgs] as const
}

export function getMessagingTopicsTopicIdSubscribersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['get']>[0],
) {
  return {
    queryKey: computed(() => getMessagingTopicsTopicIdSubscribersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .topics(toValue(params))
        .subscribers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingTopicsTopicIdSubscribersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMessagingTopicsTopicIdSubscribersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .topics(toValue(params))
          .subscribers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>) {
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
      const { data, error } = await client.messaging
        .topics(toValue(params))
        .subscribers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messaging.topics>['subscribers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.messaging.topics>['subscribers']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0]
  >,
) {
  return [
    'messaging',
    '/messaging/topics/{topicId}/subscribers/{subscriberId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMessagingTopicsTopicIdSubscribersSubscriberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.messaging
        .topics(toValue(params))
        .subscribers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.messaging.topics>['subscribers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMessagingTopicsTopicIdSubscribersSubscriberIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.messaging
          .topics(toValue(params))
          .subscribers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0]
  >,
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
        .topics(toValue(params))
        .subscribers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.messaging.topics>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.messaging.topics>['subscribers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesQueryOptions(options?: Parameters<typeof client.sites.get>[0]) {
  return {
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getSitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sites.post>[0]
            options?: Parameters<typeof client.sites.post>[1]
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

export function getSitesFrameworksQueryOptions(
  options?: Parameters<typeof client.sites.frameworks.get>[0],
) {
  return {
    queryKey: getSitesFrameworksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.frameworks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSitesFrameworks<
  TData = Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.frameworks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sites.frameworks.get>>, { error: null }>['data'],
          ReturnType<typeof getSitesFrameworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.frameworks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesFrameworksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.frameworks.get({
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

export function getSitesSpecificationsQueryKey() {
  return ['sites', '/sites/specifications'] as const
}

export function getSitesSpecificationsQueryOptions(
  options?: Parameters<typeof client.sites.specifications.get>[0],
) {
  return {
    queryKey: getSitesSpecificationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sites.specifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sites.specifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sites.specifications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSpecificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.specifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSitesSpecificationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sites.specifications.get({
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

export function getSitesSiteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{siteId}', toValue(params)] as const
}

export function getSitesSiteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSitesSiteIdMutationKey() {
  return ['sites', '/sites/{siteId}', 'PUT'] as const
}

export function getPutSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).deployment.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/deployments', toValue(params), keyArgs] as const
}

export function getSitesSiteIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).deployments.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .deployments.duplicate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sites>['deployments']['duplicate']['post']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .deployments.template.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client
        .sites(toValue(params))
        .deployments.vcs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
) {
  return [
    'sites',
    '/sites/{siteId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdDeploymentsDeploymentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdDeploymentsDeploymentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .deployments(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sites>['deployments']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sites',
    '/sites/{siteId}/deployments/{deploymentId}/download',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSitesSiteIdDeploymentsDeploymentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .deployments(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sites>['deployments']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSitesSiteIdDeploymentsDeploymentIdDownloadQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .deployments(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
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
        .sites(toValue(params))
        .deployments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{siteId}/logs', toValue(params), keyArgs] as const
}

export function getSitesSiteIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSitesSiteIdLogsLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['logs']>[0]>,
) {
  return ['sites', '/sites/{siteId}/logs/{logId}', toValue(params), toValue(params2)] as const
}

export function getSitesSiteIdLogsLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['logs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdLogsLogIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .logs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['logs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['logs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdLogsLogIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdLogsLogIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .logs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['logs']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .logs(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['logs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSitesSiteIdVariablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
) {
  return ['sites', '/sites/{siteId}/variables', toValue(params)] as const
}

export function getSitesSiteIdVariablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.sites>['variables']['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdVariablesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sites>['variables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdVariablesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdVariablesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .variables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>) {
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
      const { data, error } = await client.sites(toValue(params)).variables.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
) {
  return [
    'sites',
    '/sites/{siteId}/variables/{variableId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSitesSiteIdVariablesVariableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSitesSiteIdVariablesVariableIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sites(toValue(params))
        .variables(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sites>['variables']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSitesSiteIdVariablesVariableIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSitesSiteIdVariablesVariableIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sites(toValue(params))
          .variables(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .variables(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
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
      const { data, error } = await client
        .sites(toValue(params))
        .variables(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sites>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sites>['variables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getStorageBucketsQueryOptions(
  options?: Parameters<typeof client.storage.buckets.get>[0],
) {
  return {
    queryKey: getStorageBucketsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStorageBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storage.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.storage.buckets.get>>, { error: null }>['data'],
          ReturnType<typeof getStorageBucketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storage.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStorageBucketsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage.buckets.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.storage.buckets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.storage.buckets.post>[0]
            options?: Parameters<typeof client.storage.buckets.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
) {
  return ['storage', '/storage/buckets/{bucketId}', toValue(params)] as const
}

export function getStorageBucketsBucketIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.storage.buckets>['get']>[0],
) {
  return {
    queryKey: computed(() => getStorageBucketsBucketIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStorageBucketsBucketIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>) {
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
      const { data, error } = await client.storage.buckets(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>) {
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
      const { data, error } = await client.storage.buckets(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storage', '/storage/buckets/{bucketId}/files', toValue(params), keyArgs] as const
}

export function getStorageBucketsBucketIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.storage.buckets>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getStorageBucketsBucketIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storage.buckets>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdFilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStorageBucketsBucketIdFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>) {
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
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
) {
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStorageBucketsBucketIdFilesFileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStorageBucketsBucketIdFilesFileIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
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
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.storage.buckets>['files']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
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
        .buckets(toValue(params))
        .files(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/download',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStorageBucketsBucketIdFilesFileIdDownloadQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.storage.buckets>['files']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdFilesFileIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStorageBucketsBucketIdFilesFileIdDownloadQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .files(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStorageBucketsBucketIdFilesFileIdPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/preview',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStorageBucketsBucketIdFilesFileIdPreviewQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files(toValue(params2))
        .preview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.storage.buckets>['files']>['preview']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdFilesFileIdPreviewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStorageBucketsBucketIdFilesFileIdPreviewQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .files(toValue(params2))
          .preview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStorageBucketsBucketIdFilesFileIdViewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'storage',
    '/storage/buckets/{bucketId}/files/{fileId}/view',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStorageBucketsBucketIdFilesFileIdViewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getStorageBucketsBucketIdFilesFileIdViewQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storage
        .buckets(toValue(params))
        .files(toValue(params2))
        .view.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.storage.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.storage.buckets>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.storage.buckets>['files']>['view']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStorageBucketsBucketIdFilesFileIdViewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getStorageBucketsBucketIdFilesFileIdViewQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storage
          .buckets(toValue(params))
          .files(toValue(params2))
          .view.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions(options?: Parameters<typeof client.teams.get>[0]) {
  return {
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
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

export function getTeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{teamId}', toValue(params)] as const
}

export function getTeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTeamsTeamIdMutationKey() {
  return ['teams', '/teams/{teamId}', 'PUT'] as const
}

export function getPutTeamsTeamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamId}/memberships', toValue(params), keyArgs] as const
}

export function getTeamsTeamIdMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).memberships.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
) {
  return [
    'teams',
    '/teams/{teamId}/memberships/{membershipId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTeamsTeamIdMembershipsMembershipIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdMembershipsMembershipIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .memberships(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdMembershipsMembershipIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdMembershipsMembershipIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .memberships(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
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
      const { data, error } = await client
        .teams(toValue(params))
        .memberships(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.teams>['memberships']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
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
      const { data, error } = await client
        .teams(toValue(params))
        .memberships(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.teams>['memberships']>['patch']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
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
        .teams(toValue(params))
        .memberships(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.teams>['memberships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTeamsTeamIdPrefsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
) {
  return ['teams', '/teams/{teamId}/prefs', toValue(params)] as const
}

export function getTeamsTeamIdPrefsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIdPrefsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .prefs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['prefs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIdPrefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIdPrefsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .prefs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>) {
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
      const { data, error } = await client.teams(toValue(params)).prefs.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tokens',
    '/tokens/buckets/{bucketId}/files/{fileId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTokensBucketsBucketIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensBucketsBucketIdFilesFileIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tokens
        .buckets(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensBucketsBucketIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTokensBucketsBucketIdFilesFileIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tokens
          .buckets(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0]>,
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
      const { data, error } = await client.tokens
        .buckets(toValue(params))
        .files(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tokens.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tokens.buckets>['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tokens.buckets>['files']>['post']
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

export function getTokensTokenIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
) {
  return ['tokens', '/tokens/{tokenId}', toValue(params)] as const
}

export function getTokensTokenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: Parameters<ReturnType<typeof client.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getTokensTokenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTokensTokenIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTokensTokenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTokensTokenIdMutationKey() {
  return ['tokens', '/tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteTokensTokenIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>) {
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
      const { data, error } = await client.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>) {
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
      const { data, error } = await client.tokens(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTokensTokenId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tokens>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.argon2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.argon2.post>[0]
            options?: Parameters<typeof client.users.argon2.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.bcrypt.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.bcrypt.post>[0]
            options?: Parameters<typeof client.users.bcrypt.post>[1]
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

export function getUsersIdentitiesQueryOptions(
  options?: Parameters<typeof client.users.identities.get>[0],
) {
  return {
    queryKey: getUsersIdentitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersIdentities<
  TData = Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.identities.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersIdentitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.identities.get({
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

export function getDeleteUsersIdentitiesIdentityIdMutationKey() {
  return ['users', '/users/identities/{identityId}', 'DELETE'] as const
}

export function getDeleteUsersIdentitiesIdentityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.identities>[0]>) {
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
      const { data, error } = await client.users.identities(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.md5.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.md5.post>[0]
            options?: Parameters<typeof client.users.md5.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.phpass.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.phpass.post>[0]
            options?: Parameters<typeof client.users.phpass.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.scrypt.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.scrypt.post>[0]
            options?: Parameters<typeof client.users.scrypt.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.sha.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.sha.post>[0]
            options?: Parameters<typeof client.users.sha.post>[1]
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

export function getUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}', toValue(params)] as const
}

export function getUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).email.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).jwts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).labels.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/logs', toValue(params), keyArgs] as const
}

export function getUsersUserIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/memberships', toValue(params), keyArgs] as const
}

export function getUsersUserIdMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).mfa.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.users>['mfa']['authenticators']>[0]
  >,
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
        .users(toValue(params))
        .mfa.authenticators(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.users>['mfa']['authenticators']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserIdMfaFactorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/mfa/factors', toValue(params)] as const
}

export function getUsersUserIdMfaFactorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['mfa']['factors']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdMfaFactorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .mfa.factors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['factors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdMfaFactorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdMfaFactorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .mfa.factors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersUserIdMfaRecoveryCodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/mfa/recovery-codes', toValue(params)] as const
}

export function getUsersUserIdMfaRecoveryCodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdMfaRecoveryCodesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .mfa['recovery-codes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdMfaRecoveryCodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdMfaRecoveryCodesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .mfa['recovery-codes'].get({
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

export function getPutUsersUserIdMfaRecoveryCodesMutationKey() {
  return ['users', '/users/{userId}/mfa/recovery-codes', 'PUT'] as const
}

export function getPutUsersUserIdMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        .mfa['recovery-codes'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        .mfa['recovery-codes'].patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.users>['mfa']['recovery-codes']['patch']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).name.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).password.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).phone.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserIdPrefsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/prefs', toValue(params)] as const
}

export function getUsersUserIdPrefsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdPrefsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .prefs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['prefs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdPrefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['prefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdPrefsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .prefs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).prefs.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserIdSessionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userId}/sessions', toValue(params)] as const
}

export function getUsersUserIdSessionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['sessions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdSessionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['sessions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdSessionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdSessionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .sessions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).sessions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).sessions.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['sessions']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .sessions(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['sessions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['sessions']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['sessions']>['delete']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).status.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{userId}/targets', toValue(params), keyArgs] as const
}

export function getUsersUserIdTargetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdTargetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .targets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['targets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdTargetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .targets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).targets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
) {
  return ['users', '/users/{userId}/targets/{targetId}', toValue(params), toValue(params2)] as const
}

export function getUsersUserIdTargetsTargetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIdTargetsTargetIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .targets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIdTargetsTargetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserIdTargetsTargetIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .targets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .targets(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['targets']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['targets']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .targets(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['targets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).tokens.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).verification.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        .verification.phone.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['verification']['phone']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['verification']['phone']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.users>['verification']['phone']['patch']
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
