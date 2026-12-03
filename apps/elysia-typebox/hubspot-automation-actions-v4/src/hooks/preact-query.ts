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

export function getAutomationKey() {
  return ['automation'] as const
}

export function getAutomationActions202609AppIdQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/actions/2026-09/{appId}', params, keyArgs] as const
}

export function getAutomationActions202609AppIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAutomationActions202609AppIdMutationKey() {
  return ['automation', '/automation/actions/2026-09/{appId}', 'POST'] as const
}

export function getPostAutomationActions202609AppIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.automation.actions)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationActions202609AppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationActions202609AppId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAutomationActions202609AppIdMutationOptions<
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

export function getAutomationActions202609AppIdDefinitionIdQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAutomationActions202609AppIdDefinitionIdMutationKey() {
  return ['automation', '/automation/actions/2026-09/{appId}/{definitionId}', 'DELETE'] as const
}

export function getDeleteAutomationActions202609AppIdDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationActions202609AppIdDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['delete']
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
  const mutationDefaults = getDeleteAutomationActions202609AppIdDefinitionIdMutationOptions<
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

export function getPatchAutomationActions202609AppIdDefinitionIdMutationKey() {
  return ['automation', '/automation/actions/2026-09/{appId}/{definitionId}', 'PATCH'] as const
}

export function getPatchAutomationActions202609AppIdDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAutomationActions202609AppIdDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAutomationActions202609AppIdDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['patch']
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
  const mutationDefaults = getPatchAutomationActions202609AppIdDefinitionIdMutationOptions<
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

export function getAutomationActions202609AppIdDefinitionIdFunctionsQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions',
    params,
    params2,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdFunctionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdFunctionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(
        params2,
      ).functions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdFunctions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['functions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionIdFunctions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['functions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    params,
    params2,
    params3,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    'PUT',
  ] as const
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
    getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationOptions<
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

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    'DELETE',
  ] as const
}

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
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
    getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeMutationOptions<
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

export function getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryKey
    >
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    'PUT',
  ] as const
}

export function getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
    getPutAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationOptions<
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

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    'DELETE',
  ] as const
}

export function getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .functions(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['functions']
              >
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
    getDeleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionIdMutationOptions<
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

export function getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
    params,
    params2,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['requires-object']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)[
        'requires-object'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdRequiresObject<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['requires-object']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.automation.actions)['2026-09']>
      >['requires-object']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionIdRequiresObject<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['requires-object']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.automation.actions)['2026-09']>
      >['requires-object']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRequiresObjectQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAutomationActions202609AppIdDefinitionIdRequiresObjectMutationKey() {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
    'POST',
  ] as const
}

export function getPostAutomationActions202609AppIdDefinitionIdRequiresObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.automation.actions)['2026-09']>
          >['requires-object']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationActions202609AppIdDefinitionIdRequiresObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)[
        'requires-object'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationActions202609AppIdDefinitionIdRequiresObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.automation.actions)['2026-09']>
        >['requires-object']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['requires-object']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.automation.actions)['2026-09']>
            >['requires-object']['post']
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
    getPostAutomationActions202609AppIdDefinitionIdRequiresObjectMutationOptions<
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

export function getAutomationActions202609AppIdDefinitionIdRevisionsQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/revisions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdRevisionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(
        params2,
      ).revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRevisionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAutomationActions202609AppIdDefinitionIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.automation.actions)['2026-09']>
              >['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRevisionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
) {
  return [
    'automation',
    '/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation.actions['2026-09'](params)(params2)
        .revisions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAutomationActions202609AppIdDefinitionIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryOptions<TData, TError>(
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

export function useSuspenseAutomationActions202609AppIdDefinitionIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation.actions)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.automation.actions)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.automation.actions)['2026-09']>>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAutomationActions202609AppIdDefinitionIdRevisionsRevisionIdQueryOptions<TData, TError>(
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

export function getPostAutomationActionsCallbacks202609CompleteMutationKey() {
  return ['automation', '/automation/actions/callbacks/2026-09/complete', 'POST'] as const
}

export function getPostAutomationActionsCallbacks202609CompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
      >[0]
      options?: Parameters<
        (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationActionsCallbacks202609CompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions.callbacks['2026-09'].complete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationActionsCallbacks202609Complete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.automation.actions.callbacks)['2026-09']['complete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
          >[0]
          options?: Parameters<
            (typeof client.automation.actions.callbacks)['2026-09']['complete']['post']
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
  const mutationDefaults = getPostAutomationActionsCallbacks202609CompleteMutationOptions<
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

export function getPostAutomationActionsCallbacks202609CallbackIdCompleteMutationKey() {
  return [
    'automation',
    '/automation/actions/callbacks/2026-09/{callbackId}/complete',
    'POST',
  ] as const
}

export function getPostAutomationActionsCallbacks202609CallbackIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.automation.actions.callbacks)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationActionsCallbacks202609CallbackIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automation.actions.callbacks['2026-09'](
        params,
      ).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAutomationActionsCallbacks202609CallbackIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.automation.actions.callbacks)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.automation.actions.callbacks)['2026-09']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.automation.actions.callbacks)['2026-09']>['complete']['post']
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
  const mutationDefaults = getPostAutomationActionsCallbacks202609CallbackIdCompleteMutationOptions<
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
