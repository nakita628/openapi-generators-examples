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

export function getAddonsKey() {
  return ['addons'] as const
}

export function getClusterRegistrationsKey() {
  return ['cluster-registrations'] as const
}

export function getClustersKey() {
  return ['clusters'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostClustersNameEncryptionConfigAssociateMutationKey() {
  return ['clusters', '/clusters/{name}/encryption-config/associate', 'POST'] as const
}

export function getPostClustersNameEncryptionConfigAssociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameEncryptionConfigAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['encryption-config'].associate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameEncryptionConfigAssociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['encryption-config']['associate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['encryption-config']['associate']['post']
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
  const mutationDefaults = getPostClustersNameEncryptionConfigAssociateMutationOptions<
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

export function getPostClustersNameIdentityProviderConfigsAssociateMutationKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/associate', 'POST'] as const
}

export function getPostClustersNameIdentityProviderConfigsAssociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameIdentityProviderConfigsAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['identity-provider-configs'].associate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameIdentityProviderConfigsAssociate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['associate']['post']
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
  const mutationDefaults = getPostClustersNameIdentityProviderConfigsAssociateMutationOptions<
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

export function getClustersNameAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/addons', toValue(params), keyArgs] as const
}

export function getClustersNameAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameAddonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameAddonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClustersNameAddonsMutationKey() {
  return ['clusters', '/clusters/{name}/addons', 'POST'] as const
}

export function getPostClustersNameAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(toValue(params)).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['addons']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersNameAddonsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersQueryKey(options?: Parameters<typeof client.clusters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters', keyArgs] as const
}

export function getClustersQueryOptions(options?: Parameters<typeof client.clusters.get>[0]) {
  return {
    queryKey: getClustersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClusters<
  TData = Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clusters.get>>, { error: null }>['data'],
          ReturnType<typeof getClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clusters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClustersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clusters.get({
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

export function getPostClustersMutationKey() {
  return ['clusters', '/clusters', 'POST'] as const
}

export function getPostClustersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clusters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clusters.post>[0]
      options?: Parameters<typeof client.clusters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusters<
  TError = Exclude<Awaited<ReturnType<typeof client.clusters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clusters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.clusters.post>[0]
            options?: Parameters<typeof client.clusters.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersNameFargateProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/fargate-profiles', toValue(params), keyArgs] as const
}

export function getClustersNameFargateProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameFargateProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['fargate-profiles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameFargateProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameFargateProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameFargateProfilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['fargate-profiles'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClustersNameFargateProfilesMutationKey() {
  return ['clusters', '/clusters/{name}/fargate-profiles', 'POST'] as const
}

export function getPostClustersNameFargateProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameFargateProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['fargate-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameFargateProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['fargate-profiles']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersNameFargateProfilesMutationOptions<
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

export function getClustersNameNodeGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/node-groups', toValue(params), keyArgs] as const
}

export function getClustersNameNodeGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameNodeGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameNodeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameNodeGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameNodeGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['node-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClustersNameNodeGroupsMutationKey() {
  return ['clusters', '/clusters/{name}/node-groups', 'POST'] as const
}

export function getPostClustersNameNodeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameNodeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameNodeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['node-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['node-groups']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersNameNodeGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getClustersNameAddonsAddonNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{name}/addons/{addonName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersNameAddonsAddonNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameAddonsAddonNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameAddonsAddonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameAddonsAddonNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameAddonsAddonNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteClustersNameAddonsAddonNameMutationKey() {
  return ['clusters', '/clusters/{name}/addons/{addonName}', 'DELETE'] as const
}

export function getDeleteClustersNameAddonsAddonNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersNameAddonsAddonNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .addons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersNameAddonsAddonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['addons']>['delete']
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
  const mutationDefaults = getDeleteClustersNameAddonsAddonNameMutationOptions<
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

export function getClustersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{name}', toValue(params)] as const
}

export function getClustersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteClustersNameMutationKey() {
  return ['clusters', '/clusters/{name}', 'DELETE'] as const
}

export function getDeleteClustersNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClustersNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersNameFargateProfilesFargateProfileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{name}/fargate-profiles/{fargateProfileName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersNameFargateProfilesFargateProfileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getClustersNameFargateProfilesFargateProfileNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['fargate-profiles'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameFargateProfilesFargateProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameFargateProfilesFargateProfileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getClustersNameFargateProfilesFargateProfileNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['fargate-profiles'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteClustersNameFargateProfilesFargateProfileNameMutationKey() {
  return ['clusters', '/clusters/{name}/fargate-profiles/{fargateProfileName}', 'DELETE'] as const
}

export function getDeleteClustersNameFargateProfilesFargateProfileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersNameFargateProfilesFargateProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['fargate-profiles'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersNameFargateProfilesFargateProfileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['fargate-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['fargate-profiles']>['delete']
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
  const mutationDefaults = getDeleteClustersNameFargateProfilesFargateProfileNameMutationOptions<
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

export function getClustersNameNodeGroupsNodegroupNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{name}/node-groups/{nodegroupName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersNameNodeGroupsNodegroupNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameNodeGroupsNodegroupNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameNodeGroupsNodegroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameNodeGroupsNodegroupNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameNodeGroupsNodegroupNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['node-groups'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteClustersNameNodeGroupsNodegroupNameMutationKey() {
  return ['clusters', '/clusters/{name}/node-groups/{nodegroupName}', 'DELETE'] as const
}

export function getDeleteClustersNameNodeGroupsNodegroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersNameNodeGroupsNodegroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersNameNodeGroupsNodegroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['delete']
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
  const mutationDefaults = getDeleteClustersNameNodeGroupsNodegroupNameMutationOptions<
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

export function getDeleteClusterRegistrationsNameMutationKey() {
  return ['cluster-registrations', '/cluster-registrations/{name}', 'DELETE'] as const
}

export function getDeleteClusterRegistrationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-registrations']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClusterRegistrationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-registrations'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClusterRegistrationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['cluster-registrations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['cluster-registrations']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['cluster-registrations']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClusterRegistrationsNameMutationOptions<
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

export function getAddonsConfigurationSchemasAddonNameAddonVersionQueryKey(
  options: Parameters<
    (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/configuration-schemas#addonName&addonVersion', keyArgs] as const
}

export function getAddonsConfigurationSchemasAddonNameAddonVersionQueryOptions(
  options: Parameters<
    (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
  >[0],
) {
  return {
    queryKey: getAddonsConfigurationSchemasAddonNameAddonVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addons[
        'configuration-schemas#addonName&addonVersion'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAddonsConfigurationSchemasAddonNameAddonVersion<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAddonsConfigurationSchemasAddonNameAddonVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.addons)['configuration-schemas#addonName&addonVersion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddonsConfigurationSchemasAddonNameAddonVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addons[
          'configuration-schemas#addonName&addonVersion'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAddonsSupportedVersionsQueryKey(
  options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['addons', '/addons/supported-versions', keyArgs] as const
}

export function getAddonsSupportedVersionsQueryOptions(
  options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0],
) {
  return {
    queryKey: getAddonsSupportedVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.addons['supported-versions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAddonsSupportedVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.addons)['supported-versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAddonsSupportedVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.addons)['supported-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAddonsSupportedVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.addons['supported-versions'].get({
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

export function getPostClustersNameIdentityProviderConfigsDescribeMutationKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/describe', 'POST'] as const
}

export function getPostClustersNameIdentityProviderConfigsDescribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameIdentityProviderConfigsDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['identity-provider-configs'].describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameIdentityProviderConfigsDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.clusters>['identity-provider-configs']['describe']['post']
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
  const mutationDefaults = getPostClustersNameIdentityProviderConfigsDescribeMutationOptions<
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

export function getClustersNameUpdatesUpdateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['updates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{name}/updates/{updateId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getClustersNameUpdatesUpdateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['updates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameUpdatesUpdateIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .updates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameUpdatesUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['updates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameUpdatesUpdateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['updates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getClustersNameUpdatesUpdateIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .updates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClustersNameIdentityProviderConfigsDisassociateMutationKey() {
  return ['clusters', '/clusters/{name}/identity-provider-configs/disassociate', 'POST'] as const
}

export function getPostClustersNameIdentityProviderConfigsDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameIdentityProviderConfigsDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['identity-provider-configs'].disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameIdentityProviderConfigsDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.clusters>['identity-provider-configs']['disassociate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.clusters
                >['identity-provider-configs']['disassociate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.clusters
              >['identity-provider-configs']['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.clusters
              >['identity-provider-configs']['disassociate']['post']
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
  const mutationDefaults = getPostClustersNameIdentityProviderConfigsDisassociateMutationOptions<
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

export function getClustersNameIdentityProviderConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{name}/identity-provider-configs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getClustersNameIdentityProviderConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameIdentityProviderConfigsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['identity-provider-configs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameIdentityProviderConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameIdentityProviderConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['identity-provider-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getClustersNameIdentityProviderConfigsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          ['identity-provider-configs'].get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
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
          ReturnType<typeof getTagsResourceArnQueryKey>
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
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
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

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersNameUpdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clusters', '/clusters/{name}/updates', toValue(params), keyArgs] as const
}

export function getClustersNameUpdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersNameUpdatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersNameUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersNameUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersNameUpdatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .updates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClustersNameUpdatesMutationKey() {
  return ['clusters', '/clusters/{name}/updates', 'POST'] as const
}

export function getPostClustersNameUpdatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clusters(toValue(params)).updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['updates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['updates']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersNameUpdatesMutationOptions<TError, TOnMutateResult>(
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

export function getPostClusterRegistrationsMutationKey() {
  return ['cluster-registrations', '/cluster-registrations', 'POST'] as const
}

export function getPostClusterRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['cluster-registrations']['post']>[0]
      options?: Parameters<(typeof client)['cluster-registrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClusterRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cluster-registrations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClusterRegistrations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['cluster-registrations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['cluster-registrations']['post']>[0]
            options?: Parameters<(typeof client)['cluster-registrations']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClusterRegistrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClustersNameAddonsAddonNameUpdateMutationKey() {
  return ['clusters', '/clusters/{name}/addons/{addonName}/update', 'POST'] as const
}

export function getPostClustersNameAddonsAddonNameUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameAddonsAddonNameUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .addons(toValue(params2))
        .update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameAddonsAddonNameUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['addons']>['update']['post']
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
  const mutationDefaults = getPostClustersNameAddonsAddonNameUpdateMutationOptions<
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

export function getPostClustersNameUpdateConfigMutationKey() {
  return ['clusters', '/clusters/{name}/update-config', 'POST'] as const
}

export function getPostClustersNameUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameUpdateConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['update-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.clusters>['update-config']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClustersNameUpdateConfigMutationOptions<TError, TOnMutateResult>(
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

export function getPostClustersNameNodeGroupsNodegroupNameUpdateConfigMutationKey() {
  return ['clusters', '/clusters/{name}/node-groups/{nodegroupName}/update-config', 'POST'] as const
}

export function getPostClustersNameNodeGroupsNodegroupNameUpdateConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameNodeGroupsNodegroupNameUpdateConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'](toValue(params2))
        ['update-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameNodeGroupsNodegroupNameUpdateConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['node-groups']
                >['update-config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-config']['post']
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
  const mutationDefaults = getPostClustersNameNodeGroupsNodegroupNameUpdateConfigMutationOptions<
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

export function getPostClustersNameNodeGroupsNodegroupNameUpdateVersionMutationKey() {
  return [
    'clusters',
    '/clusters/{name}/node-groups/{nodegroupName}/update-version',
    'POST',
  ] as const
}

export function getPostClustersNameNodeGroupsNodegroupNameUpdateVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClustersNameNodeGroupsNodegroupNameUpdateVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(toValue(params))
        ['node-groups'](toValue(params2))
        ['update-version'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClustersNameNodeGroupsNodegroupNameUpdateVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clusters>['node-groups']>['update-version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['node-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.clusters>['node-groups']
                >['update-version']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.clusters>['node-groups']
              >['update-version']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.clusters>['node-groups']
              >['update-version']['post']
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
  const mutationDefaults = getPostClustersNameNodeGroupsNodegroupNameUpdateVersionMutationOptions<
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
