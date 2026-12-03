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

export function getClientKey() {
  return ['client'] as const
}

export function getDomainKey() {
  return ['domain'] as const
}

export function getFleetKey() {
  return ['fleet'] as const
}

export function getTeamKey() {
  return ['team'] as const
}

export function getTenantKey() {
  return ['tenant'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostClientMutationKey() {
  return ['client', '/client', 'POST'] as const
}

export function getPostClientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.client.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.client.post>[0]
      options?: Parameters<typeof client.client.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClient<
  TError = Exclude<Awaited<ReturnType<typeof client.client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.client.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.client.post>[0]
            options?: Parameters<typeof client.client.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClientClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
) {
  return ['client', '/client/{client_id}', toValue(params)] as const
}

export function getClientClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
  options?: Parameters<ReturnType<typeof client.client>['get']>[0],
) {
  return {
    queryKey: computed(() => getClientClientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .client(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClientClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.client>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientClientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClientClientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .client(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClientClientIdTokenKindQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.client>['token']>[0]>,
) {
  return ['client', '/client/{client_id}/token/{kind}', toValue(params), toValue(params2)] as const
}

export function getClientClientIdTokenKindQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.client>['token']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.client>['token']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClientClientIdTokenKindQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .client(toValue(params))
        .token(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClientClientIdTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.client>['token']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.client>['token']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClientClientIdTokenKindQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.client>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClientClientIdTokenKindQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .client(toValue(params))
          .token(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainDomainnameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domain>[0]>,
) {
  return ['domain', '/domain/{domainname}', toValue(params)] as const
}

export function getDomainDomainnameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domain>[0]>,
  options?: Parameters<ReturnType<typeof client.domain>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainDomainnameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domain(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainDomainname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domain>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domain>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainDomainnameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainDomainnameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domain(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFleetFleetnameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.fleet>[0]>,
) {
  return ['fleet', '/fleet/{fleetname}', toValue(params)] as const
}

export function getFleetFleetnameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.fleet>[0]>,
  options?: Parameters<ReturnType<typeof client.fleet>['get']>[0],
) {
  return {
    queryKey: computed(() => getFleetFleetnameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .fleet(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFleetFleetname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.fleet>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.fleet>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFleetFleetnameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.fleet>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFleetFleetnameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .fleet(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamTeamnameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
) {
  return ['team', '/team/{teamname}', toValue(params)] as const
}

export function getTeamTeamnameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: Parameters<ReturnType<typeof client.team>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamTeamnameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .team(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamTeamname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.team>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.team>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.team>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamTeamnameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.team>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamTeamnameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .team(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTenantTenantnameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tenant>[0]>,
) {
  return ['tenant', '/tenant/{tenantname}', toValue(params)] as const
}

export function getTenantTenantnameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tenant>[0]>,
  options?: Parameters<ReturnType<typeof client.tenant>['get']>[0],
) {
  return {
    queryKey: computed(() => getTenantTenantnameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tenant(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTenantTenantname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tenant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tenant>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTenantTenantnameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTenantTenantnameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tenant(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{username}', toValue(params)] as const
}

export function getUserUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUsernameTokenKindQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['token']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user',
    '/user/{username}/token/{kind}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getUserUsernameTokenKindQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['token']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUsernameTokenKindQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .token(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUsernameTokenKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['token']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['token']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUsernameTokenKindQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUsernameTokenKindQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .token(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
