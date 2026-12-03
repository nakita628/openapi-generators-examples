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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{name}', toValue(params)] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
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
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ParentAssessmentsMutationKey() {
  return ['v1', '/v1/{parent}/assessments', 'POST'] as const
}

export function getPostV1ParentAssessmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assessments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['assessments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['assessments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['assessments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).assessments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentAssessments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['assessments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['assessments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['assessments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['assessments']['post']>[1]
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
  const mutationDefaults = getPostV1ParentAssessmentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentFirewallpoliciesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/firewallpolicies', toValue(params), keyArgs] as const
}

export function getV1ParentFirewallpoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentFirewallpoliciesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .firewallpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentFirewallpolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentFirewallpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentFirewallpoliciesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .firewallpolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentFirewallpoliciesMutationKey() {
  return ['v1', '/v1/{parent}/firewallpolicies', 'POST'] as const
}

export function getPostV1ParentFirewallpoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentFirewallpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).firewallpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentFirewallpolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['firewallpolicies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['firewallpolicies']['post']>[1]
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
  const mutationDefaults = getPostV1ParentFirewallpoliciesMutationOptions<TError, TOnMutateResult>(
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

export function getV1ParentKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/keys', toValue(params), keyArgs] as const
}

export function getV1ParentKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ParentKeysMutationKey() {
  return ['v1', '/v1/{parent}/keys', 'POST'] as const
}

export function getPostV1ParentKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['keys']['post']>[1]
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
  const mutationDefaults = getPostV1ParentKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ParentMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/memberships', toValue(params), keyArgs] as const
}

export function getV1ParentMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentMembershipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['memberships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['memberships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['memberships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentMembershipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentRelatedaccountgroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/relatedaccountgroups', toValue(params), keyArgs] as const
}

export function getV1ParentRelatedaccountgroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentRelatedaccountgroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .relatedaccountgroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentRelatedaccountgroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentRelatedaccountgroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['relatedaccountgroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentRelatedaccountgroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .relatedaccountgroups.get({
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

export function getPostV1ProjectRelatedaccountgroupmembershipsSearchMutationKey() {
  return ['v1', '/v1/{project}/relatedaccountgroupmemberships:search', 'POST'] as const
}

export function getPostV1ProjectRelatedaccountgroupmembershipsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectRelatedaccountgroupmembershipsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(toValue(params))
        ['relatedaccountgroupmemberships:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectRelatedaccountgroupmembershipsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['relatedaccountgroupmemberships:search']['post']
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
  const mutationDefaults = getPostV1ProjectRelatedaccountgroupmembershipsSearchMutationOptions<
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
