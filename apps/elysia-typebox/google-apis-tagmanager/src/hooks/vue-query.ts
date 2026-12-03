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

export function getTagmanagerKey() {
  return ['tagmanager'] as const
}

export function getTagmanagerV2AccountsQueryKey(
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts', keyArgs] as const
}

export function getTagmanagerV2AccountsQueryOptions(
  options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0],
) {
  return {
    queryKey: getTagmanagerV2AccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager.v2.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2Accounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tagmanager.v2.accounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2AccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tagmanager.v2.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagmanagerV2AccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager.v2.accounts.get({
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

export function getTagmanagerV2AccountsContainersLookupQueryKey(
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/accounts/containers:lookup', keyArgs] as const
}

export function getTagmanagerV2AccountsContainersLookupQueryOptions(
  options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0],
) {
  return {
    queryKey: getTagmanagerV2AccountsContainersLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager.v2.accounts['containers:lookup'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2AccountsContainersLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2AccountsContainersLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tagmanager.v2.accounts)['containers:lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagmanagerV2AccountsContainersLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager.v2.accounts['containers:lookup'].get({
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

export function getTagmanagerV2ParentBuiltInVariablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tagmanager',
    '/tagmanager/v2/{parent}/built_in_variables',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTagmanagerV2ParentBuiltInVariablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentBuiltInVariablesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .built_in_variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentBuiltInVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentBuiltInVariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTagmanagerV2ParentBuiltInVariablesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .built_in_variables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentBuiltInVariablesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/built_in_variables', 'POST'] as const
}

export function getPostTagmanagerV2ParentBuiltInVariablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentBuiltInVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .built_in_variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentBuiltInVariables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentBuiltInVariablesMutationOptions<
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

export function getTagmanagerV2ParentClientsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .clients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentClientsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/clients', 'POST'] as const
}

export function getPostTagmanagerV2ParentClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['clients']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['clients']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentClientsMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentContainersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentContainersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentContainersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .containers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentContainers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentContainersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentContainersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .containers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentContainersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/containers', 'POST'] as const
}

export function getPostTagmanagerV2ParentContainersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentContainersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .containers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentContainers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['containers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['containers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentContainersMutationOptions<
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

export function getTagmanagerV2ParentDestinationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations', toValue(params)] as const
}

export function getTagmanagerV2ParentDestinationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentDestinationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .destinations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentDestinations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentDestinationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentDestinationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .destinations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentDestinationsLinkMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/destinations:link', 'POST'] as const
}

export function getPostTagmanagerV2ParentDestinationsLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentDestinationsLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        ['destinations:link'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentDestinationsLink<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['destinations:link']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentDestinationsLinkMutationOptions<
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

export function getTagmanagerV2ParentEnvironmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentEnvironmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentEnvironmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentEnvironmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .environments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentEnvironmentsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/environments', 'POST'] as const
}

export function getPostTagmanagerV2ParentEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['environments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['environments']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentEnvironmentsMutationOptions<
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

export function getTagmanagerV2ParentFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentFoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentFoldersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .folders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentFoldersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/folders', 'POST'] as const
}

export function getPostTagmanagerV2ParentFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['folders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['folders']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentGtagConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentGtagConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentGtagConfigQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .gtag_config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentGtagConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentGtagConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentGtagConfigQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .gtag_config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentGtagConfigMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/gtag_config', 'POST'] as const
}

export function getPostTagmanagerV2ParentGtagConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentGtagConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .gtag_config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentGtagConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['gtag_config']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentGtagConfigMutationOptions<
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

export function getTagmanagerV2ParentTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTagsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/tags', 'POST'] as const
}

export function getPostTagmanagerV2ParentTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(toValue(params)).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['tags']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTagsMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2ParentTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTemplatesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/templates', 'POST'] as const
}

export function getPostTagmanagerV2ParentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['templates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['templates']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTemplatesMutationOptions<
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

export function getTagmanagerV2ParentTriggersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentTriggersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentTriggersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentTriggersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentTriggersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .triggers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentTriggersMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/triggers', 'POST'] as const
}

export function getPostTagmanagerV2ParentTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentTriggers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['triggers']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentTriggersMutationOptions<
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

export function getTagmanagerV2ParentUserPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tagmanager',
    '/tagmanager/v2/{parent}/user_permissions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTagmanagerV2ParentUserPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentUserPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .user_permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentUserPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentUserPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentUserPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .user_permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentUserPermissionsMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/user_permissions', 'POST'] as const
}

export function getPostTagmanagerV2ParentUserPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentUserPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .user_permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentUserPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['user_permissions']['post']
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
  const mutationDefaults = getPostTagmanagerV2ParentUserPermissionsMutationOptions<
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

export function getTagmanagerV2ParentVariablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentVariablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentVariablesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .variables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentVariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentVariablesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .variables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentVariablesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/variables', 'POST'] as const
}

export function getPostTagmanagerV2ParentVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['variables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['variables']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentVariablesMutationOptions<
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

export function getTagmanagerV2ParentVersionHeadersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tagmanager',
    '/tagmanager/v2/{parent}/version_headers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getTagmanagerV2ParentVersionHeadersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentVersionHeadersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .version_headers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentVersionHeaders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentVersionHeadersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentVersionHeadersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .version_headers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentVersionHeadersLatestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/version_headers:latest', toValue(params)] as const
}

export function getTagmanagerV2ParentVersionHeadersLatestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentVersionHeadersLatestQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        ['version_headers:latest'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentVersionHeadersLatest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentVersionHeadersLatestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.tagmanager.v2>['version_headers:latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentVersionHeadersLatestQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          ['version_headers:latest'].get({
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

export function getTagmanagerV2ParentVersionsLiveQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
) {
  return ['tagmanager', '/tagmanager/v2/{parent}/versions:live', toValue(params)] as const
}

export function getTagmanagerV2ParentVersionsLiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentVersionsLiveQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        ['versions:live'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentVersionsLive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentVersionsLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['versions:live']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentVersionsLiveQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          ['versions:live'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagmanagerV2ParentWorkspacesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentWorkspacesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentWorkspacesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .workspaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentWorkspacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentWorkspacesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .workspaces.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentWorkspacesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/workspaces', 'POST'] as const
}

export function getPostTagmanagerV2ParentWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['workspaces']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentWorkspacesMutationOptions<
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

export function getTagmanagerV2ParentZonesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', toValue(params), keyArgs] as const
}

export function getTagmanagerV2ParentZonesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2ParentZonesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .zones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2ParentZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2ParentZonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2ParentZonesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .zones.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagmanagerV2ParentZonesMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{parent}/zones', 'POST'] as const
}

export function getPostTagmanagerV2ParentZonesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2ParentZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(toValue(params)).zones.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2ParentZones<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['zones']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['zones']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagmanagerV2ParentZonesMutationOptions<TError, TOnMutateResult>(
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

export function getTagmanagerV2PathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tagmanager', '/tagmanager/v2/{path}', toValue(params), keyArgs] as const
}

export function getTagmanagerV2PathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2PathQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2Path<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2PathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2PathQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTagmanagerV2PathMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'PUT'] as const
}

export function getPutTagmanagerV2PathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTagmanagerV2PathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTagmanagerV2PathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTagmanagerV2PathMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}', 'DELETE'] as const
}

export function getDeleteTagmanagerV2PathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagmanagerV2PathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagmanagerV2Path<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tagmanager.v2>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagmanagerV2PathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagmanagerV2PathBuiltInVariablesRevertMutationKey() {
  return ['tagmanager', '/tagmanager/v2/{path}/built_in_variables:revert', 'POST'] as const
}

export function getPostTagmanagerV2PathBuiltInVariablesRevertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagmanagerV2PathBuiltInVariablesRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        ['built_in_variables:revert'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagmanagerV2PathBuiltInVariablesRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tagmanager.v2>['built_in_variables:revert']['post']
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
  const mutationDefaults = getPostTagmanagerV2PathBuiltInVariablesRevertMutationOptions<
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

export function getTagmanagerV2PathStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
) {
  return ['tagmanager', '/tagmanager/v2/{path}/status', toValue(params)] as const
}

export function getTagmanagerV2PathStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getTagmanagerV2PathStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tagmanager
        .v2(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagmanagerV2PathStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tagmanager.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tagmanager.v2>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagmanagerV2PathStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tagmanager.v2>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagmanagerV2PathStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tagmanager
          .v2(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
