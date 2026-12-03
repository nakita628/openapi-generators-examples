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

export function getCanariesKey() {
  return ['canaries'] as const
}

export function getCanaryKey() {
  return ['canary'] as const
}

export function getGroupKey() {
  return ['group'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getResourceKey() {
  return ['resource'] as const
}

export function getRuntimeVersionsKey() {
  return ['runtime-versions'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPatchGroupGroupIdentifierAssociateMutationKey() {
  return ['group', '/group/{groupIdentifier}/associate', 'PATCH'] as const
}

export function getPatchGroupGroupIdentifierAssociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group>['associate']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.group>['associate']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupGroupIdentifierAssociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(params).associate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupGroupIdentifierAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['associate']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.group>['associate']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.group>['associate']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupGroupIdentifierAssociateMutationOptions<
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

export function getPostCanaryMutationKey() {
  return ['canary', '/canary', 'POST'] as const
}

export function getPostCanaryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.canary.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.canary.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.canary.post>[0]
      options?: Parameters<typeof client.canary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanary<
  TError = Exclude<Awaited<ReturnType<typeof client.canary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.canary.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.canary.post>[0]
          options?: Parameters<typeof client.canary.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupMutationKey() {
  return ['group', '/group', 'POST'] as const
}

export function getPostGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.group.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.group.post>[0]
      options?: Parameters<typeof client.group.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.group.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.group.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.group.post>[0]
          options?: Parameters<typeof client.group.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCanaryNameQueryKey(params: Parameters<typeof client.canary>[0]) {
  return ['canary', '/canary/{name}', params] as const
}

export function getCanaryNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: Parameters<ReturnType<typeof client.canary>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCanaryNameQueryKey>
  >({
    queryKey: getCanaryNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .canary(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCanaryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCanaryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.canary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCanaryNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCanaryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCanaryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.canary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCanaryNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCanaryNameMutationKey() {
  return ['canary', '/canary/{name}', 'DELETE'] as const
}

export function getDeleteCanaryNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.canary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.canary>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.canary>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCanaryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.canary>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.canary>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCanaryNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCanaryNameMutationKey() {
  return ['canary', '/canary/{name}', 'PATCH'] as const
}

export function getPatchCanaryNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.canary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.canary>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.canary>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCanaryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCanaryName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.canary>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.canary>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCanaryNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupGroupIdentifierQueryKey(params: Parameters<typeof client.group>[0]) {
  return ['group', '/group/{groupIdentifier}', params] as const
}

export function getGroupGroupIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: Parameters<ReturnType<typeof client.group>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupGroupIdentifierQueryKey>
  >({
    queryKey: getGroupGroupIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .group(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupGroupIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupGroupIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupGroupIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupGroupIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.group>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupGroupIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.group>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupGroupIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteGroupGroupIdentifierMutationKey() {
  return ['group', '/group/{groupIdentifier}', 'DELETE'] as const
}

export function getDeleteGroupGroupIdentifierMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.group>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.group>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupGroupIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupGroupIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.group>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.group>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupGroupIdentifierMutationOptions<TError, TOnMutateResult>(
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

export function getPostCanariesMutationKey() {
  return ['canaries', '/canaries', 'POST'] as const
}

export function getPostCanariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.canaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.canaries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.canaries.post>[0]
      options?: Parameters<typeof client.canaries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanaries<
  TError = Exclude<Awaited<ReturnType<typeof client.canaries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.canaries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.canaries.post>[0]
          options?: Parameters<typeof client.canaries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCanariesLastRunMutationKey() {
  return ['canaries', '/canaries/last-run', 'POST'] as const
}

export function getPostCanariesLastRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.canaries)['last-run']['post']>[0]
      options?: Parameters<(typeof client.canaries)['last-run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanariesLastRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canaries['last-run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanariesLastRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.canaries)['last-run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.canaries)['last-run']['post']>[0]
          options?: Parameters<(typeof client.canaries)['last-run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanariesLastRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRuntimeVersionsMutationKey() {
  return ['runtime-versions', '/runtime-versions', 'POST'] as const
}

export function getPostRuntimeVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['runtime-versions']['post']>[0]
      options?: Parameters<(typeof client)['runtime-versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRuntimeVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['runtime-versions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRuntimeVersions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['runtime-versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['runtime-versions']['post']>[0]
          options?: Parameters<(typeof client)['runtime-versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRuntimeVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGroupGroupIdentifierDisassociateMutationKey() {
  return ['group', '/group/{groupIdentifier}/disassociate', 'PATCH'] as const
}

export function getPatchGroupGroupIdentifierDisassociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupGroupIdentifierDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(params).disassociate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGroupGroupIdentifierDisassociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['disassociate']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.group>['disassociate']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGroupGroupIdentifierDisassociateMutationOptions<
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

export function getPostCanaryNameRunsMutationKey() {
  return ['canary', '/canary/{name}/runs', 'POST'] as const
}

export function getPostCanaryNameRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.canary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.canary>['runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.canary>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanaryNameRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary(params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanaryNameRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.canary>['runs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.canary>['runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanaryNameRunsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResourceResourceArnGroupsMutationKey() {
  return ['resource', '/resource/{resourceArn}/groups', 'POST'] as const
}

export function getPostResourceResourceArnGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.resource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.resource>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.resource>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourceResourceArnGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resource(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResourceResourceArnGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.resource>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.resource>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.resource>['groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.resource>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResourceResourceArnGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getPostGroupGroupIdentifierResourcesMutationKey() {
  return ['group', '/group/{groupIdentifier}/resources', 'POST'] as const
}

export function getPostGroupGroupIdentifierResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group>['resources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.group>['resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupGroupIdentifierResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group(params).resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupGroupIdentifierResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.group>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.group>['resources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.group>['resources']['post']>[0]
          options?: Parameters<ReturnType<typeof client.group>['resources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupGroupIdentifierResourcesMutationOptions<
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.post>[0]
          options?: Parameters<typeof client.groups.post>[1]
        },
        TOnMutateResult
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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

export function getPostCanaryNameStartMutationKey() {
  return ['canary', '/canary/{name}/start', 'POST'] as const
}

export function getPostCanaryNameStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.canary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.canary>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.canary>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanaryNameStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanaryNameStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.canary>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.canary>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanaryNameStartMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCanaryNameStopMutationKey() {
  return ['canary', '/canary/{name}/stop', 'POST'] as const
}

export function getPostCanaryNameStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.canary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCanaryNameStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.canary(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCanaryNameStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.canary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.canary>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.canary>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCanaryNameStopMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
