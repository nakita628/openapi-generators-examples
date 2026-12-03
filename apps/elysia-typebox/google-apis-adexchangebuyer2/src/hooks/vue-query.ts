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

export function getV2beta1Key() {
  return ['v2beta1'] as const
}

export function getV2beta1AccountsAccountIdClientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/clients', toValue(params), keyArgs] as const
}

export function getV2beta1AccountsAccountIdClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdClientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1AccountsAccountIdClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>) {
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
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdClientsClientAccountIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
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
        .accounts(toValue(params))
        .clients(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients(toValue(params2))
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients(toValue(params2))
          .invitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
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
        .accounts(toValue(params))
        .clients(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2beta1.accounts>['clients']
              >['invitations']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']>[0]
  >,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/invitations/{invitationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients(toValue(params2))
        .invitations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['invitations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients(toValue(params2))
          .invitations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients(toValue(params2))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdClientsClientAccountIdUsersQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients(toValue(params2))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>[0]
  >,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/clients/{clientAccountId}/users/{userId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .clients(toValue(params2))
        .users(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .clients(toValue(params2))
          .users(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>[0]
  >,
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
        .accounts(toValue(params))
        .clients(toValue(params2))
        .users(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['clients']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2beta1.accounts>['clients']>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/creatives', toValue(params), keyArgs] as const
}

export function getV2beta1AccountsAccountIdCreativesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdCreativesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdCreativesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1AccountsAccountIdCreativesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .creatives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>) {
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
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .creatives.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdCreativesCreativeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .creatives(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdCreativesCreativeIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .creatives(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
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
        .accounts(toValue(params))
        .creatives(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/creatives/{creativeId}/dealAssociations',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['creatives']>['dealAssociations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .creatives(toValue(params2))
        .dealAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .creatives(toValue(params2))
          .dealAssociations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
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
        .accounts(toValue(params))
        .creatives(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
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
        .accounts(toValue(params))
        .creatives(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['creatives']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/finalizedProposals',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdFinalizedProposalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdFinalizedProposalsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .finalizedProposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['finalizedProposals']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdFinalizedProposalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdFinalizedProposalsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .finalizedProposals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/products', toValue(params), keyArgs] as const
}

export function getV2beta1AccountsAccountIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['products']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdProductsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1AccountsAccountIdProductsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0]>,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/products/{productId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdProductsProductIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .products(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['products']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['products']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdProductsProductIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .products(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdProposalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/accounts/{accountId}/proposals', toValue(params), keyArgs] as const
}

export function getV2beta1AccountsAccountIdProposalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdProposalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .proposals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdProposalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1AccountsAccountIdProposalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .proposals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>) {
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
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .proposals.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0]>,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/proposals/{proposalId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdProposalsProposalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdProposalsProposalIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .proposals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2beta1.accounts>['proposals']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdProposalsProposalIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdProposalsProposalIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .proposals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0]>,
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
        .accounts(toValue(params))
        .proposals(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1.accounts>['proposals']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/publisherProfiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1AccountsAccountIdPublisherProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1AccountsAccountIdPublisherProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .publisherProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdPublisherProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .publisherProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0]
  >,
) {
  return [
    'v2beta1',
    '/v2beta1/accounts/{accountId}/publisherProfiles/{publisherProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2beta1
        .accounts(toValue(params))
        .publisherProfiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1.accounts>['publisherProfiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2beta1
          .accounts(toValue(params))
          .publisherProfiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/bidMetrics', toValue(params), keyArgs] as const
}

export function getV2beta1FilterSetNameBidMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameBidMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .bidMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidMetrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameBidMetricsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1FilterSetNameBidMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .bidMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidResponseErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/bidResponseErrors',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameBidResponseErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameBidResponseErrorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .bidResponseErrors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['bidResponseErrors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameBidResponseErrorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameBidResponseErrorsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .bidResponseErrors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/bidResponsesWithoutBids',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameBidResponsesWithoutBidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .bidResponsesWithoutBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2beta1>['bidResponsesWithoutBids']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameBidResponsesWithoutBidsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .bidResponsesWithoutBids.get({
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

export function getV2beta1FilterSetNameFilteredBidRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBidRequests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameFilteredBidRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameFilteredBidRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .filteredBidRequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBidRequests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameFilteredBidRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameFilteredBidRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .filteredBidRequests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/filteredBids', toValue(params), keyArgs] as const
}

export function getV2beta1FilterSetNameFilteredBidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filteredBids']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameFilteredBidsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .filteredBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameFilteredBidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1FilterSetNameFilteredBidsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .filteredBids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/creatives',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .filteredBids(toValue(params2))
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['creatives']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .filteredBids(toValue(params2))
          .creatives.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/filteredBids/{creativeStatusId}/details',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .filteredBids(toValue(params2))
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2beta1>['filteredBids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2beta1>['filteredBids']>['details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .filteredBids(toValue(params2))
          .details.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameImpressionMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/impressionMetrics',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameImpressionMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameImpressionMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .impressionMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['impressionMetrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameImpressionMetricsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameImpressionMetricsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .impressionMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameLosingBidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{filterSetName}/losingBids', toValue(params), keyArgs] as const
}

export function getV2beta1FilterSetNameLosingBidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['losingBids']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1FilterSetNameLosingBidsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .losingBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['losingBids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameLosingBidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1FilterSetNameLosingBidsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .losingBids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2beta1FilterSetNameNonBillableWinningBidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2beta1',
    '/v2beta1/{filterSetName}/nonBillableWinningBids',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV2beta1FilterSetNameNonBillableWinningBidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV2beta1FilterSetNameNonBillableWinningBidsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .nonBillableWinningBids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['nonBillableWinningBids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1FilterSetNameNonBillableWinningBidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2beta1FilterSetNameNonBillableWinningBidsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .nonBillableWinningBids.get({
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

export function getV2beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
) {
  return ['v2beta1', '/v2beta1/{name}', toValue(params)] as const
}

export function getV2beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2beta1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2beta1NameMutationKey() {
  return ['v2beta1', '/v2beta1/{name}', 'DELETE'] as const
}

export function getDeleteV2beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>) {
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
      const { data, error } = await client.v2beta1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta1', '/v2beta1/{ownerName}/filterSets', toValue(params), keyArgs] as const
}

export function getV2beta1OwnerNameFilterSetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v2beta1>['filterSets']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2beta1OwnerNameFilterSetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v2beta1(toValue(params))
        .filterSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta1>['filterSets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2beta1OwnerNameFilterSetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2beta1OwnerNameFilterSetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v2beta1(toValue(params))
          .filterSets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>) {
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
      const { data, error } = await client.v2beta1(toValue(params)).filterSets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
