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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2EntityTypeEntitiesDeleteEntitiesWithConditionsMutationKey() {
  return ['v2', '/v2/{entityType}/entities:deleteEntitiesWithConditions', 'POST'] as const
}

export function getPostV2EntityTypeEntitiesDeleteEntitiesWithConditionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntityTypeEntitiesDeleteEntitiesWithConditionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(params)
        ['entities:deleteEntitiesWithConditions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntityTypeEntitiesDeleteEntitiesWithConditions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2>['entities:deleteEntitiesWithConditions']['post']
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
  const mutationDefaults = getPostV2EntityTypeEntitiesDeleteEntitiesWithConditionsMutationOptions<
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

export function getPostV2EntityTypeEntitiesUpdateEntitiesWithConditionsMutationKey() {
  return ['v2', '/v2/{entityType}/entities:updateEntitiesWithConditions', 'POST'] as const
}

export function getPostV2EntityTypeEntitiesUpdateEntitiesWithConditionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EntityTypeEntitiesUpdateEntitiesWithConditionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(params)
        ['entities:updateEntitiesWithConditions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EntityTypeEntitiesUpdateEntitiesWithConditions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2>['entities:updateEntitiesWithConditions']['post']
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
  const mutationDefaults = getPostV2EntityTypeEntitiesUpdateEntitiesWithConditionsMutationOptions<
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

export function getV2NameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function getV2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameQueryKey>
  >({
    queryKey: getV2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentActionsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['actions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/actions', params, keyArgs] as const
}

export function getV2ParentActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['actions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentActionsQueryKey>
  >({
    queryKey: getV2ParentActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['actions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['actions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentActionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ParentEntitiesQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/entities', params, keyArgs] as const
}

export function getV2ParentEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentEntitiesQueryKey>
  >({
    queryKey: getV2ParentEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .entities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentEntitiesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentEntitiesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentEntitiesMutationKey() {
  return ['v2', '/v2/{parent}/entities', 'POST'] as const
}

export function getPostV2ParentEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['entities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['entities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['entities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['entities']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['entities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentEntitiesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentEntityTypesQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['entityTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/entityTypes', params, keyArgs] as const
}

export function getV2ParentEntityTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['entityTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentEntityTypesQueryKey>
  >({
    queryKey: getV2ParentEntityTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .entityTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentEntityTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentEntityTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['entityTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentEntityTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentEntityTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['entityTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentEntityTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['entityTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentEntityTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
