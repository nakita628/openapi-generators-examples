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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV2PromptsQueryKey(options?: Parameters<typeof client.v2.prompts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts', keyArgs] as const
}

export function getV2PromptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.prompts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PromptsQueryKey>
  >({
    queryKey: getV2PromptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.prompts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Prompts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PromptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Prompts<
  TData = Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PromptsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2PromptsMutationKey() {
  return ['v2', '/v2/prompts', 'POST'] as const
}

export function getPostV2PromptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.prompts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.prompts.post>[0]
      options?: Parameters<typeof client.v2.prompts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PromptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.prompts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.prompts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.prompts.post>[0]
          options?: Parameters<typeof client.v2.prompts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PromptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PromptsPromptIdQueryKey(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts/{prompt_id}', params, keyArgs] as const
}

export function getV2PromptsPromptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PromptsPromptIdQueryKey>
  >({
    queryKey: getV2PromptsPromptIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .prompts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PromptsPromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PromptsPromptIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2PromptsPromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PromptsPromptIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2PromptsPromptIdMutationKey() {
  return ['v2', '/v2/prompts/{prompt_id}', 'DELETE'] as const
}

export function getDeleteV2PromptsPromptIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.prompts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2PromptsPromptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.prompts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2PromptsPromptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2PromptsPromptIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV2PromptsPromptIdMutationKey() {
  return ['v2', '/v2/prompts/{prompt_id}', 'PATCH'] as const
}

export function getPatchV2PromptsPromptIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.prompts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2PromptsPromptIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.prompts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2PromptsPromptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2PromptsPromptIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PromptsPromptIdVersionsQueryKey(
  params: Parameters<typeof client.v2.prompts>[0],
) {
  return ['v2', '/v2/prompts/{prompt_id}/versions', params] as const
}

export function getV2PromptsPromptIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PromptsPromptIdVersionsQueryKey>
  >({
    queryKey: getV2PromptsPromptIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .prompts(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PromptsPromptIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PromptsPromptIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PromptsPromptIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PromptsPromptIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2PromptsPromptIdVersionsMutationKey() {
  return ['v2', '/v2/prompts/{prompt_id}/versions', 'POST'] as const
}

export function getPostV2PromptsPromptIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.prompts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PromptsPromptIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.prompts(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PromptsPromptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PromptsPromptIdVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getV2PromptsPromptIdVersionsVersionQueryKey(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts/{prompt_id}/versions/{version}', params, params2, keyArgs] as const
}

export function getV2PromptsPromptIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PromptsPromptIdVersionsVersionQueryKey>
  >({
    queryKey: getV2PromptsPromptIdVersionsVersionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .prompts(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PromptsPromptIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PromptsPromptIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PromptsPromptIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PromptsPromptIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PromptsPromptIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV2PromptsPromptIdVersionsVersionMutationKey() {
  return ['v2', '/v2/prompts/{prompt_id}/versions/{version}', 'PATCH'] as const
}

export function getPatchV2PromptsPromptIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2PromptsPromptIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.prompts(params).versions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2PromptsPromptIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']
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
  const mutationDefaults = getPatchV2PromptsPromptIdVersionsVersionMutationOptions<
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

export function getV2SkillsQueryKey(options?: Parameters<typeof client.v2.skills.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills', keyArgs] as const
}

export function getV2SkillsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.skills.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SkillsQueryKey>
  >({
    queryKey: getV2SkillsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.skills.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Skills<
  TData = Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.skills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SkillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Skills<
  TData = Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.skills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SkillsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2SkillsMutationKey() {
  return ['v2', '/v2/skills', 'POST'] as const
}

export function getPostV2SkillsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.skills.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.skills.post>[0]
      options?: Parameters<typeof client.v2.skills.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SkillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.skills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Skills<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.skills.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.skills.post>[0]
          options?: Parameters<typeof client.v2.skills.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SkillsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SkillsSkillIdQueryKey(
  params: Parameters<typeof client.v2.skills>[0],
  options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills/{skill_id}', params, keyArgs] as const
}

export function getV2SkillsSkillIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SkillsSkillIdQueryKey>
  >({
    queryKey: getV2SkillsSkillIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .skills(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SkillsSkillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SkillsSkillIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SkillsSkillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SkillsSkillIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2SkillsSkillIdMutationKey() {
  return ['v2', '/v2/skills/{skill_id}', 'DELETE'] as const
}

export function getDeleteV2SkillsSkillIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.skills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SkillsSkillIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.skills(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SkillsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SkillsSkillIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2SkillsSkillIdMutationKey() {
  return ['v2', '/v2/skills/{skill_id}', 'PATCH'] as const
}

export function getPatchV2SkillsSkillIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.skills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.skills>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.skills>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SkillsSkillIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.skills(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SkillsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.skills>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2.skills>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2SkillsSkillIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SkillsSkillIdVersionsQueryKey(params: Parameters<typeof client.v2.skills>[0]) {
  return ['v2', '/v2/skills/{skill_id}/versions', params] as const
}

export function getV2SkillsSkillIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SkillsSkillIdVersionsQueryKey>
  >({
    queryKey: getV2SkillsSkillIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .skills(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SkillsSkillIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SkillsSkillIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SkillsSkillIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SkillsSkillIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2SkillsSkillIdVersionsMutationKey() {
  return ['v2', '/v2/skills/{skill_id}/versions', 'POST'] as const
}

export function getPostV2SkillsSkillIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.skills>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SkillsSkillIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.skills(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SkillsSkillIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SkillsSkillIdVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getV2SkillsSkillIdVersionsVersionQueryKey(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills/{skill_id}/versions/{version}', params, params2, keyArgs] as const
}

export function getV2SkillsSkillIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SkillsSkillIdVersionsVersionQueryKey>
  >({
    queryKey: getV2SkillsSkillIdVersionsVersionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .skills(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SkillsSkillIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SkillsSkillIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SkillsSkillIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SkillsSkillIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SkillsSkillIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV2SkillsSkillIdVersionsVersionMutationKey() {
  return ['v2', '/v2/skills/{skill_id}/versions/{version}', 'PATCH'] as const
}

export function getPatchV2SkillsSkillIdVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SkillsSkillIdVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.skills(params).versions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SkillsSkillIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']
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
  const mutationDefaults = getPatchV2SkillsSkillIdVersionsVersionMutationOptions<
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

export function getPostV1AudioSpeechMutationKey() {
  return ['v1', '/v1/audio/speech', 'POST'] as const
}

export function getPostV1AudioSpeechMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.speech.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.speech.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.audio.speech.post>[0]
      options?: Parameters<typeof client.v1.audio.speech.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioSpeechMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.speech.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioSpeech<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.speech.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.speech.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.audio.speech.post>[0]
          options?: Parameters<typeof client.v1.audio.speech.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioSpeechMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ModelsQueryKey(options?: Parameters<typeof client.v1.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/models', keyArgs] as const
}

export function getV1ModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ModelsQueryKey>
  >({
    queryKey: getV1ModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Models<
  TData = Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Models<
  TData = Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ModelsModelIdQueryKey(params: Parameters<typeof client.v1.models>[0]) {
  return ['v1', '/v1/models/{model_id}', params] as const
}

export function getV1ModelsModelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ModelsModelIdQueryKey>
  >({
    queryKey: getV1ModelsModelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ModelsModelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ModelsModelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ModelsModelIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1ModelsModelIdMutationKey() {
  return ['v1', '/v1/models/{model_id}', 'DELETE'] as const
}

export function getDeleteV1ModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.models(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.models>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.models>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ModelsModelIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ResponsesMutationKey() {
  return ['v1', '/v1/responses', 'POST'] as const
}

export function getPostV1ResponsesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.responses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.responses.post>[0]
      options?: Parameters<typeof client.v1.responses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResponsesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.responses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Responses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.responses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.responses.post>[0]
          options?: Parameters<typeof client.v1.responses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ResponsesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ResponsesInputTokensMutationKey() {
  return ['v1', '/v1/responses/input_tokens', 'POST'] as const
}

export function getPostV1ResponsesInputTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.responses.input_tokens.post>[0]
      options?: Parameters<typeof client.v1.responses.input_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResponsesInputTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.responses.input_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ResponsesInputTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.responses.input_tokens.post>[0]
          options?: Parameters<typeof client.v1.responses.input_tokens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ResponsesInputTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ClientSessionsMutationKey() {
  return ['v1', '/v1/client/sessions', 'POST'] as const
}

export function getPostV1ClientSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.client.sessions.post>[0]
      options?: Parameters<typeof client.v1.client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClientSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ClientSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.client.sessions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.client.sessions.post>[0]
          options?: Parameters<typeof client.v1.client.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ClientSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ServiceAccountsQueryKey(
  options: Parameters<(typeof client.v1)['service-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/service-accounts', keyArgs] as const
}

export function getV1ServiceAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1)['service-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServiceAccountsQueryKey>
  >({
    queryKey: getV1ServiceAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['service-accounts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServiceAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['service-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ServiceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ServiceAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['service-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ServiceAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ServiceAccountsMutationKey() {
  return ['v1', '/v1/service-accounts', 'POST'] as const
}

export function getPostV1ServiceAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['service-accounts']['post']>[0]
      options?: Parameters<(typeof client.v1)['service-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServiceAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['service-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServiceAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['service-accounts']['post']>[0]
          options?: Parameters<(typeof client.v1)['service-accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ServiceAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ServiceAccountsAssignableRolesQueryKey(
  options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/service-accounts/assignable-roles', keyArgs] as const
}

export function getV1ServiceAccountsAssignableRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServiceAccountsAssignableRolesQueryKey>
  >({
    queryKey: getV1ServiceAccountsAssignableRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['service-accounts']['assignable-roles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServiceAccountsAssignableRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsAssignableRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1ServiceAccountsAssignableRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServiceAccountsAssignableRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsAssignableRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1ServiceAccountsAssignableRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ServiceAccountsServiceAccountIdQueryKey(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
) {
  return ['v1', '/v1/service-accounts/{service_account_id}', params] as const
}

export function getV1ServiceAccountsServiceAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServiceAccountsServiceAccountIdQueryKey>
  >({
    queryKey: getV1ServiceAccountsServiceAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['service-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServiceAccountsServiceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsServiceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServiceAccountsServiceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServiceAccountsServiceAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsServiceAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServiceAccountsServiceAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ServiceAccountsServiceAccountIdMutationKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}', 'DELETE'] as const
}

export function getDeleteV1ServiceAccountsServiceAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['service-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ServiceAccountsServiceAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['service-accounts'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ServiceAccountsServiceAccountIdMutationOptions<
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

export function getPatchV1ServiceAccountsServiceAccountIdMutationKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}', 'PATCH'] as const
}

export function getPatchV1ServiceAccountsServiceAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['service-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ServiceAccountsServiceAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['service-accounts'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ServiceAccountsServiceAccountIdMutationOptions<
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

export function getV1ServiceAccountsServiceAccountIdRolesQueryKey(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
) {
  return ['v1', '/v1/service-accounts/{service_account_id}/roles', params] as const
}

export function getV1ServiceAccountsServiceAccountIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ServiceAccountsServiceAccountIdRolesQueryKey>
  >({
    queryKey: getV1ServiceAccountsServiceAccountIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['service-accounts'](params).roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ServiceAccountsServiceAccountIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsServiceAccountIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ServiceAccountsServiceAccountIdRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ServiceAccountsServiceAccountIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ServiceAccountsServiceAccountIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ServiceAccountsServiceAccountIdRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ServiceAccountsServiceAccountIdRolesMutationKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}/roles', 'PUT'] as const
}

export function getPutV1ServiceAccountsServiceAccountIdRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['service-accounts']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ServiceAccountsServiceAccountIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['service-accounts'](params).roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ServiceAccountsServiceAccountIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']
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
  const mutationDefaults = getPutV1ServiceAccountsServiceAccountIdRolesMutationOptions<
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

export function getV1ConversationsQueryKey(
  options?: Parameters<typeof client.v1.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/conversations', keyArgs] as const
}

export function getV1ConversationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.conversations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConversationsQueryKey>
  >({
    queryKey: getV1ConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.conversations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Conversations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Conversations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.conversations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConversationsMutationKey() {
  return ['v1', '/v1/conversations', 'POST'] as const
}

export function getPostV1ConversationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.conversations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.conversations.post>[0]
      options?: Parameters<typeof client.v1.conversations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConversationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.conversations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.conversations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.conversations.post>[0]
          options?: Parameters<typeof client.v1.conversations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConversationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConversationsConversationIdQueryKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}', params] as const
}

export function getV1ConversationsConversationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: Parameters<ReturnType<typeof client.v1.conversations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConversationsConversationIdQueryKey>
  >({
    queryKey: getV1ConversationsConversationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .conversations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConversationsConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConversationsConversationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConversationsConversationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConversationsConversationIdMutationKey() {
  return ['v1', '/v1/conversations/{conversation_id}', 'POST'] as const
}

export function getPostV1ConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.conversations>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.conversations>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.conversations(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.conversations>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.conversations>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConversationsConversationIdMutationOptions<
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

export function getDeleteV1ConversationsConversationIdMutationKey() {
  return ['v1', '/v1/conversations/{conversation_id}', 'DELETE'] as const
}

export function getDeleteV1ConversationsConversationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConversationsConversationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.conversations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConversationsConversationIdMutationOptions<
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

export function getV1ConversationsConversationIdHistoryQueryKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}/history', params] as const
}

export function getV1ConversationsConversationIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: Parameters<ReturnType<typeof client.v1.conversations>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConversationsConversationIdHistoryQueryKey>
  >({
    queryKey: getV1ConversationsConversationIdHistoryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .conversations(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConversationsConversationIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConversationsConversationIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConversationsConversationIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConversationsConversationIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConversationsConversationIdMessagesQueryKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}/messages', params] as const
}

export function getV1ConversationsConversationIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: Parameters<ReturnType<typeof client.v1.conversations>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConversationsConversationIdMessagesQueryKey>
  >({
    queryKey: getV1ConversationsConversationIdMessagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .conversations(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConversationsConversationIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConversationsConversationIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConversationsConversationIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConversationsConversationIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.conversations>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConversationsConversationIdMessagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ConversationsConversationIdRestartMutationKey() {
  return ['v1', '/v1/conversations/{conversation_id}/restart', 'POST'] as const
}

export function getPostV1ConversationsConversationIdRestartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConversationsConversationIdRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.conversations(params).restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConversationsConversationIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConversationsConversationIdRestartMutationOptions<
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

export function getV1AgentsQueryKey(options?: Parameters<typeof client.v1.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents', keyArgs] as const
}

export function getV1AgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsQueryKey>
  >({
    queryKey: getV1AgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Agents<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Agents<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AgentsMutationKey() {
  return ['v1', '/v1/agents', 'POST'] as const
}

export function getPostV1AgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.agents.post>[0]
      options?: Parameters<typeof client.v1.agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.agents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.agents.post>[0]
          options?: Parameters<typeof client.v1.agents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AgentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AgentsPagesQueryKey(
  options?: Parameters<typeof client.v1.agents.pages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/pages', keyArgs] as const
}

export function getV1AgentsPagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.pages.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.agents.pages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsPagesQueryKey>
  >({
    queryKey: getV1AgentsPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.agents.pages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AgentsPages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agents.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AgentsPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AgentsPages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.pages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agents.pages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AgentsPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AgentsAgentIdQueryKey(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/{agent_id}', params, keyArgs] as const
}

export function getV1AgentsAgentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsAgentIdQueryKey>
  >({
    queryKey: getV1AgentsAgentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AgentsAgentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AgentsAgentIdMutationKey() {
  return ['v1', '/v1/agents/{agent_id}', 'DELETE'] as const
}

export function getDeleteV1AgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AgentsAgentIdMutationKey() {
  return ['v1', '/v1/agents/{agent_id}', 'PATCH'] as const
}

export function getPatchV1AgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.agents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.agents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.agents>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.agents>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AgentsAgentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AgentsAgentIdVersionMutationKey() {
  return ['v1', '/v1/agents/{agent_id}/version', 'PATCH'] as const
}

export function getPatchV1AgentsAgentIdVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[0]
      options: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AgentsAgentIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents(params).version.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AgentsAgentIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[0]
          options: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AgentsAgentIdVersionMutationOptions<TError, TOnMutateResult>(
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

export function getV1AgentsAgentIdVersionsQueryKey(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/{agent_id}/versions', params, keyArgs] as const
}

export function getV1AgentsAgentIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsAgentIdVersionsQueryKey>
  >({
    queryKey: getV1AgentsAgentIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .agents(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AgentsAgentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AgentsAgentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AgentsAgentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AgentsAgentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AgentsAgentIdVersionsVersionQueryKey(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
) {
  return ['v1', '/v1/agents/{agent_id}/versions/{version}', params, params2] as const
}

export function getV1AgentsAgentIdVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsAgentIdVersionsVersionQueryKey>
  >({
    queryKey: getV1AgentsAgentIdVersionsVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .agents(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AgentsAgentIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AgentsAgentIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AgentsAgentIdVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AgentsAgentIdVersionsVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AgentsAgentIdAliasesQueryKey(params: Parameters<typeof client.v1.agents>[0]) {
  return ['v1', '/v1/agents/{agent_id}/aliases', params] as const
}

export function getV1AgentsAgentIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AgentsAgentIdAliasesQueryKey>
  >({
    queryKey: getV1AgentsAgentIdAliasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .agents(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AgentsAgentIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AgentsAgentIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AgentsAgentIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AgentsAgentIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AgentsAgentIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1AgentsAgentIdAliasesMutationKey() {
  return ['v1', '/v1/agents/{agent_id}/aliases', 'PUT'] as const
}

export function getPutV1AgentsAgentIdAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[0]
      options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AgentsAgentIdAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents(params).aliases.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[0]
          options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AgentsAgentIdAliasesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1AgentsAgentIdAliasesMutationKey() {
  return ['v1', '/v1/agents/{agent_id}/aliases', 'DELETE'] as const
}

export function getDeleteV1AgentsAgentIdAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[0]
      options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AgentsAgentIdAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents(params).aliases.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[0]
          options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AgentsAgentIdAliasesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1ConversationsStreamMutationKey() {
  return ['v1', '/v1/conversations#stream', 'POST'] as const
}

export function getPostV1ConversationsStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['conversations#stream']['post']>[0]
      options?: Parameters<(typeof client.v1)['conversations#stream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConversationsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['conversations#stream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConversationsStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['conversations#stream']['post']>[0]
          options?: Parameters<(typeof client.v1)['conversations#stream']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConversationsStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ConversationsConversationIdRestartStreamMutationKey() {
  return ['v1', '/v1/conversations/{conversation_id}/restart#stream', 'POST'] as const
}

export function getPostV1ConversationsConversationIdRestartStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.conversations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConversationsConversationIdRestartStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .conversations(params)
        ['restart#stream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConversationsConversationIdRestartStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.conversations>['restart#stream']['post']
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
  const mutationDefaults = getPostV1ConversationsConversationIdRestartStreamMutationOptions<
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

export function getV1FilesQueryKey(options?: Parameters<typeof client.v1.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files', keyArgs] as const
}

export function getV1FilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesQueryKey>
  >({
    queryKey: getV1FilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Files<
  TData = Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Files<
  TData = Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1FilesMutationKey() {
  return ['v1', '/v1/files', 'POST'] as const
}

export function getPostV1FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.files.post>[0]
      options?: Parameters<typeof client.v1.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.files.post>[0]
          options?: Parameters<typeof client.v1.files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FilesFileIdQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_id}', params] as const
}

export function getV1FilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileIdQueryKey>
  >({
    queryKey: getV1FilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1FilesFileIdMutationKey() {
  return ['v1', '/v1/files/{file_id}', 'DELETE'] as const
}

export function getDeleteV1FilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1FilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FilesFileIdContentQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_id}/content', params] as const
}

export function getV1FilesFileIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileIdContentQueryKey>
  >({
    queryKey: getV1FilesFileIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileIdContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileIdUrlQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_id}/url', params, keyArgs] as const
}

export function getV1FilesFileIdUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileIdUrlQueryKey>
  >({
    queryKey: getV1FilesFileIdUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileIdUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FilesFileIdUrlQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FilesFileIdUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FilesFileIdUrlQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1FineTuningModelsModelIdMutationKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}', 'PATCH'] as const
}

export function getPatchV1FineTuningModelsModelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.fine_tuning.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1FineTuningModelsModelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.fine_tuning.models(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1FineTuningModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1FineTuningModelsModelIdMutationOptions<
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

export function getPostV1FineTuningModelsModelIdArchiveMutationKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}/archive', 'POST'] as const
}

export function getPostV1FineTuningModelsModelIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.fine_tuning.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FineTuningModelsModelIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.fine_tuning.models(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FineTuningModelsModelIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']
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
  const mutationDefaults = getPostV1FineTuningModelsModelIdArchiveMutationOptions<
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

export function getDeleteV1FineTuningModelsModelIdArchiveMutationKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}/archive', 'DELETE'] as const
}

export function getDeleteV1FineTuningModelsModelIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.fine_tuning.models>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FineTuningModelsModelIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.fine_tuning
        .models(params)
        .archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FineTuningModelsModelIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']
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
  const mutationDefaults = getDeleteV1FineTuningModelsModelIdArchiveMutationOptions<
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

export function getV1BatchJobsQueryKey(options?: Parameters<typeof client.v1.batch.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batch/jobs', keyArgs] as const
}

export function getV1BatchJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.batch.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchJobsQueryKey>
  >({
    queryKey: getV1BatchJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.batch.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchJobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batch.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BatchJobs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.batch.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BatchJobsMutationKey() {
  return ['v1', '/v1/batch/jobs', 'POST'] as const
}

export function getPostV1BatchJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.batch.jobs.post>[0]
      options?: Parameters<typeof client.v1.batch.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batch.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.batch.jobs.post>[0]
          options?: Parameters<typeof client.v1.batch.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BatchJobsJobIdQueryKey(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batch/jobs/{job_id}', params, keyArgs] as const
}

export function getV1BatchJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BatchJobsJobIdQueryKey>
  >({
    queryKey: getV1BatchJobsJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.batch
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BatchJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BatchJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BatchJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BatchJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BatchJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1BatchJobsJobIdMutationKey() {
  return ['v1', '/v1/batch/jobs/{job_id}', 'DELETE'] as const
}

export function getDeleteV1BatchJobsJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batch.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BatchJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batch.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BatchJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BatchJobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1BatchJobsJobIdCancelMutationKey() {
  return ['v1', '/v1/batch/jobs/{job_id}/cancel', 'POST'] as const
}

export function getPostV1BatchJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.batch.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BatchJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.batch.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BatchJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BatchJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1ChatCompletionsMutationKey() {
  return ['v1', '/v1/chat/completions', 'POST'] as const
}

export function getPostV1ChatCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.chat.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChatCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.chat.completions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.chat.completions.post>[0]
          options?: Parameters<typeof client.v1.chat.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ChatCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1FimCompletionsMutationKey() {
  return ['v1', '/v1/fim/completions', 'POST'] as const
}

export function getPostV1FimCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.fim.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.fim.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.fim.completions.post>[0]
      options?: Parameters<typeof client.v1.fim.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FimCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.fim.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FimCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.fim.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.fim.completions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.fim.completions.post>[0]
          options?: Parameters<typeof client.v1.fim.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FimCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AgentsCompletionsMutationKey() {
  return ['v1', '/v1/agents/completions', 'POST'] as const
}

export function getPostV1AgentsCompletionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.agents.completions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.agents.completions.post>[0]
      options?: Parameters<typeof client.v1.agents.completions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AgentsCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.agents.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AgentsCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.completions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.agents.completions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.agents.completions.post>[0]
          options?: Parameters<typeof client.v1.agents.completions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AgentsCompletionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1EmbeddingsMutationKey() {
  return ['v1', '/v1/embeddings', 'POST'] as const
}

export function getPostV1EmbeddingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.embeddings.post>[0]
      options?: Parameters<typeof client.v1.embeddings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbeddingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.embeddings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Embeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.embeddings.post>[0]
          options?: Parameters<typeof client.v1.embeddings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EmbeddingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ModerationsMutationKey() {
  return ['v1', '/v1/moderations', 'POST'] as const
}

export function getPostV1ModerationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.moderations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.moderations.post>[0]
      options?: Parameters<typeof client.v1.moderations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ModerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.moderations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Moderations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.moderations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.moderations.post>[0]
          options?: Parameters<typeof client.v1.moderations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ModerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ChatModerationsMutationKey() {
  return ['v1', '/v1/chat/moderations', 'POST'] as const
}

export function getPostV1ChatModerationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chat.moderations.post>[0]
      options?: Parameters<typeof client.v1.chat.moderations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChatModerationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chat.moderations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChatModerations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.chat.moderations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.chat.moderations.post>[0]
          options?: Parameters<typeof client.v1.chat.moderations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ChatModerationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OcrMutationKey() {
  return ['v1', '/v1/ocr', 'POST'] as const
}

export function getPostV1OcrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ocr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ocr.post>[0]
      options?: Parameters<typeof client.v1.ocr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OcrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ocr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Ocr<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ocr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ocr.post>[0]
          options?: Parameters<typeof client.v1.ocr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OcrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ClassificationsMutationKey() {
  return ['v1', '/v1/classifications', 'POST'] as const
}

export function getPostV1ClassificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.classifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.classifications.post>[0]
      options?: Parameters<typeof client.v1.classifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClassificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.classifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Classifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.classifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.classifications.post>[0]
          options?: Parameters<typeof client.v1.classifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ClassificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ChatClassificationsMutationKey() {
  return ['v1', '/v1/chat/classifications', 'POST'] as const
}

export function getPostV1ChatClassificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.chat.classifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.chat.classifications.post>[0]
      options?: Parameters<typeof client.v1.chat.classifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ChatClassificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.chat.classifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ChatClassifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.classifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.chat.classifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.chat.classifications.post>[0]
          options?: Parameters<typeof client.v1.chat.classifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ChatClassificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AudioTranscriptionsMutationKey() {
  return ['v1', '/v1/audio/transcriptions', 'POST'] as const
}

export function getPostV1AudioTranscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.audio.transcriptions.post>[0]
      options?: Parameters<typeof client.v1.audio.transcriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioTranscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.transcriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioTranscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.audio.transcriptions.post>[0]
          options?: Parameters<typeof client.v1.audio.transcriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioTranscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AudioTranscriptionsStreamMutationKey() {
  return ['v1', '/v1/audio/transcriptions#stream', 'POST'] as const
}

export function getPostV1AudioTranscriptionsStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[0]
      options?: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioTranscriptionsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio['transcriptions#stream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioTranscriptionsStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[0]
          options?: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioTranscriptionsStreamMutationOptions<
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

export function getV1LibrariesQueryKey(options?: Parameters<typeof client.v1.libraries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/libraries', keyArgs] as const
}

export function getV1LibrariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.libraries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesQueryKey>
  >({
    queryKey: getV1LibrariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Libraries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LibrariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Libraries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LibrariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1LibrariesMutationKey() {
  return ['v1', '/v1/libraries', 'POST'] as const
}

export function getPostV1LibrariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.libraries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.libraries.post>[0]
      options?: Parameters<typeof client.v1.libraries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LibrariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Libraries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.libraries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.libraries.post>[0]
          options?: Parameters<typeof client.v1.libraries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LibrariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LibrariesLibraryIdQueryKey(params: Parameters<typeof client.v1.libraries>[0]) {
  return ['v1', '/v1/libraries/{library_id}', params] as const
}

export function getV1LibrariesLibraryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.v1.libraries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1LibrariesLibraryIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}', 'PUT'] as const
}

export function getPutV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.libraries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.libraries>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1LibrariesLibraryIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}', 'DELETE'] as const
}

export function getDeleteV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1LibrariesLibraryIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}', 'PATCH'] as const
}

export function getPatchV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1LibrariesLibraryIdDocumentsQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/libraries/{library_id}/documents', params, keyArgs] as const
}

export function getV1LibrariesLibraryIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1LibrariesLibraryIdDocumentsMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/documents', 'POST'] as const
}

export function getPostV1LibrariesLibraryIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LibrariesLibraryIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LibrariesLibraryIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LibrariesLibraryIdDocumentsMutationOptions<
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

export function getV1LibrariesLibraryIdDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', params, params2] as const
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1LibrariesLibraryIdDocumentsDocumentIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'PUT'] as const
}

export function getPutV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LibrariesLibraryIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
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
  const mutationDefaults = getPutV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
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

export function getDeleteV1LibrariesLibraryIdDocumentsDocumentIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'DELETE'] as const
}

export function getDeleteV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LibrariesLibraryIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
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
  const mutationDefaults = getDeleteV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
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

export function getPatchV1LibrariesLibraryIdDocumentsDocumentIdMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'PATCH'] as const
}

export function getPatchV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1LibrariesLibraryIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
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
  const mutationDefaults = getPatchV1LibrariesLibraryIdDocumentsDocumentIdMutationOptions<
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

export function getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/text_content',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .text_content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocumentsDocumentIdTextContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocumentsDocumentIdTextContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdTextContentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/status',
    params,
    params2,
  ] as const
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocumentsDocumentIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocumentsDocumentIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/signed-url',
    params,
    params2,
  ] as const
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        ['signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/extracted-text-signed-url',
    params,
    params2,
  ] as const
}

export function getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.libraries>['documents']
    >['extracted-text-signed-url']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.libraries>['documents']
          >['extracted-text-signed-url']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        ['extracted-text-signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.libraries>['documents']
              >['extracted-text-signed-url']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.libraries>['documents']
      >['extracted-text-signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.libraries>['documents']
              >['extracted-text-signed-url']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.libraries>['documents']
      >['extracted-text-signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}/reprocess', 'POST'] as const
}

export function getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .documents(params2)
        .reprocess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LibrariesLibraryIdDocumentsDocumentIdReprocess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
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
  const mutationDefaults = getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessMutationOptions<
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

export function getV1LibrariesLibraryIdShareQueryKey(
  params: Parameters<typeof client.v1.libraries>[0],
) {
  return ['v1', '/v1/libraries/{library_id}/share', params] as const
}

export function getV1LibrariesLibraryIdShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LibrariesLibraryIdShareQueryKey>
  >({
    queryKey: getV1LibrariesLibraryIdShareQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .libraries(params)
        .share.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LibrariesLibraryIdShare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LibrariesLibraryIdShareQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LibrariesLibraryIdShare<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LibrariesLibraryIdShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LibrariesLibraryIdShareQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1LibrariesLibraryIdShareMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/share', 'PUT'] as const
}

export function getPutV1LibrariesLibraryIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LibrariesLibraryIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).share.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1LibrariesLibraryIdShareMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1LibrariesLibraryIdShareMutationKey() {
  return ['v1', '/v1/libraries/{library_id}/share', 'DELETE'] as const
}

export function getDeleteV1LibrariesLibraryIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LibrariesLibraryIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.libraries(params).share.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1LibrariesLibraryIdShareMutationOptions<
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

export function getV1ObservabilityDatasetsQueryKey(
  options?: Parameters<typeof client.v1.observability.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets', keyArgs] as const
}

export function getV1ObservabilityDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.observability.datasets.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilityDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilityDatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ObservabilityDatasetsMutationKey() {
  return ['v1', '/v1/observability/datasets', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.datasets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.datasets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.datasets.post>[0]
      options?: Parameters<typeof client.v1.observability.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.datasets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.datasets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.datasets.post>[0]
          options?: Parameters<typeof client.v1.observability.datasets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityDatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObservabilityDatasetsDatasetIdQueryKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}', params] as const
}

export function getV1ObservabilityDatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsDatasetIdQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsDatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ObservabilityDatasetsDatasetIdMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}', 'DELETE'] as const
}

export function getDeleteV1ObservabilityDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObservabilityDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ObservabilityDatasetsDatasetIdMutationOptions<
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

export function getPatchV1ObservabilityDatasetsDatasetIdMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}', 'PATCH'] as const
}

export function getPatchV1ObservabilityDatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ObservabilityDatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.datasets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ObservabilityDatasetsDatasetIdMutationOptions<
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

export function getV1ObservabilityDatasetsDatasetIdRecordsQueryKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets/{dataset_id}/records', params, keyArgs] as const
}

export function getV1ObservabilityDatasetsDatasetIdRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsDatasetIdRecordsQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsDatasetIdRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetsDatasetIdRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetsDatasetIdRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ObservabilityDatasetsDatasetIdRecordsMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/records', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsDatasetIdRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['records']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsDatasetIdRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetsDatasetIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['records']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['records']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetsDatasetIdRecordsMutationOptions<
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

export function getPostV1ObservabilityDatasetsDatasetIdRecordsBulkMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/records/bulk', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsDatasetIdRecordsBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsDatasetIdRecordsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .records.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetsDatasetIdRecordsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetsDatasetIdRecordsBulkMutationOptions<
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

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromFileMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-file', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsDatasetIdImportsFromFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .imports['from-file'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetsDatasetIdImportsFromFileMutationOptions<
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

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-spans', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .imports['from-spans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromSpans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansMutationOptions<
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

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetMutationKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-dataset', 'POST'] as const
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .imports['from-dataset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromDataset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetMutationOptions<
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

export function getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}/exports/to-jsonl', params] as const
}

export function getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .exports['to-jsonl'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetsDatasetIdExportsToJsonl<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetsDatasetIdExportsToJsonl<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdExportsToJsonlQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}/tasks/{task_id}', params, params2] as const
}

export function getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetsDatasetIdTasksTaskId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetsDatasetIdTasksTaskId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdTasksTaskIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityDatasetsDatasetIdTasksQueryKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets/{dataset_id}/tasks', params, keyArgs] as const
}

export function getV1ObservabilityDatasetsDatasetIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetsDatasetIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .datasets(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetsDatasetIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetsDatasetIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetsDatasetIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetsDatasetIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityDatasetRecordsDatasetRecordIdQueryKey(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
) {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}', params] as const
}

export function getV1ObservabilityDatasetRecordsDatasetRecordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityDatasetRecordsDatasetRecordIdQueryKey>
  >({
    queryKey: getV1ObservabilityDatasetRecordsDatasetRecordIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability['dataset-records'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityDatasetRecordsDatasetRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetRecordsDatasetRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityDatasetRecordsDatasetRecordIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityDatasetRecordsDatasetRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityDatasetRecordsDatasetRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityDatasetRecordsDatasetRecordIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdMutationKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}', 'DELETE'] as const
}

export function getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.observability)['dataset-records']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['dataset-records'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ObservabilityDatasetRecordsDatasetRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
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
  const mutationDefaults = getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdMutationOptions<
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

export function getPostV1ObservabilityDatasetRecordsBulkDeleteMutationKey() {
  return ['v1', '/v1/observability/dataset-records/bulk-delete', 'POST'] as const
}

export function getPostV1ObservabilityDatasetRecordsBulkDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityDatasetRecordsBulkDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['dataset-records']['bulk-delete'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityDatasetRecordsBulkDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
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
            ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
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
  const mutationDefaults = getPostV1ObservabilityDatasetRecordsBulkDeleteMutationOptions<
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

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadMutationKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}/payload', 'PUT'] as const
}

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.observability)['dataset-records']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['dataset-records'](params).payload.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ObservabilityDatasetRecordsDatasetRecordIdPayload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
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
  const mutationDefaults = getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadMutationOptions<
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

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesMutationKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}/properties', 'PUT'] as const
}

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.observability)['dataset-records']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['dataset-records'](
        params,
      ).properties.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ObservabilityDatasetRecordsDatasetRecordIdProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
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
    getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesMutationOptions<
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

export function getV1ObservabilityPipelinesQueryKey(
  options?: Parameters<typeof client.v1.observability.pipelines.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/pipelines', keyArgs] as const
}

export function getV1ObservabilityPipelinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.pipelines.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityPipelinesQueryKey>
  >({
    queryKey: getV1ObservabilityPipelinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.pipelines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityPipelines<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.pipelines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilityPipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityPipelines<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.pipelines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilityPipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ObservabilityPipelinesMutationKey() {
  return ['v1', '/v1/observability/pipelines', 'POST'] as const
}

export function getPostV1ObservabilityPipelinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.pipelines.post>[0]
      options?: Parameters<typeof client.v1.observability.pipelines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.pipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityPipelines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.pipelines.post>[0]
          options?: Parameters<typeof client.v1.observability.pipelines.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityPipelinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObservabilityPipelinesPipelineIdQueryKey(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
) {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', params] as const
}

export function getV1ObservabilityPipelinesPipelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityPipelinesPipelineIdQueryKey>
  >({
    queryKey: getV1ObservabilityPipelinesPipelineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .pipelines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityPipelinesPipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesPipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityPipelinesPipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityPipelinesPipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesPipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityPipelinesPipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ObservabilityPipelinesPipelineIdMutationKey() {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', 'PUT'] as const
}

export function getPutV1ObservabilityPipelinesPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObservabilityPipelinesPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.pipelines(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ObservabilityPipelinesPipelineIdMutationOptions<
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

export function getDeleteV1ObservabilityPipelinesPipelineIdMutationKey() {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', 'DELETE'] as const
}

export function getDeleteV1ObservabilityPipelinesPipelineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObservabilityPipelinesPipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.pipelines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ObservabilityPipelinesPipelineIdMutationOptions<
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

export function getPostV1ObservabilityLogsSearchMutationKey() {
  return ['v1', '/v1/observability/logs/search', 'POST'] as const
}

export function getPostV1ObservabilityLogsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.logs.search.post>[0]
      options?: Parameters<typeof client.v1.observability.logs.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityLogsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.logs.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityLogsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.logs.search.post>[0]
          options?: Parameters<typeof client.v1.observability.logs.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityLogsSearchMutationOptions<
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

export function getPostV1ObservabilityTracesSearchMutationKey() {
  return ['v1', '/v1/observability/traces/search', 'POST'] as const
}

export function getPostV1ObservabilityTracesSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.traces.search.post>[0]
      options?: Parameters<typeof client.v1.observability.traces.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityTracesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.traces.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityTracesSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.traces.search.post>[0]
          options?: Parameters<typeof client.v1.observability.traces.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityTracesSearchMutationOptions<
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

export function getPostV1ObservabilityTracesAggregateMutationKey() {
  return ['v1', '/v1/observability/traces/aggregate', 'POST'] as const
}

export function getPostV1ObservabilityTracesAggregateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.traces.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.traces.aggregate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityTracesAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.traces.aggregate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityTracesAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.traces.aggregate.post>[0]
          options?: Parameters<typeof client.v1.observability.traces.aggregate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityTracesAggregateMutationOptions<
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

export function getPostV1ObservabilitySpansSearchMutationKey() {
  return ['v1', '/v1/observability/spans/search', 'POST'] as const
}

export function getPostV1ObservabilitySpansSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.spans.search.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilitySpansSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.spans.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilitySpansSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.spans.search.post>[0]
          options?: Parameters<typeof client.v1.observability.spans.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilitySpansSearchMutationOptions<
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

export function getPostV1ObservabilitySpansAggregateMutationKey() {
  return ['v1', '/v1/observability/spans/aggregate', 'POST'] as const
}

export function getPostV1ObservabilitySpansAggregateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.spans.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.aggregate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilitySpansAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.spans.aggregate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilitySpansAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.spans.aggregate.post>[0]
          options?: Parameters<typeof client.v1.observability.spans.aggregate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilitySpansAggregateMutationOptions<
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

export function getPostV1ObservabilitySpansEvaluationsAggregateMutationKey() {
  return ['v1', '/v1/observability/spans/evaluations/aggregate', 'POST'] as const
}

export function getPostV1ObservabilitySpansEvaluationsAggregateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilitySpansEvaluationsAggregateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.spans.evaluations.aggregate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilitySpansEvaluationsAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[0]
          options?: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilitySpansEvaluationsAggregateMutationOptions<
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

export function getPostV1ObservabilitySpansEvaluationsSearchMutationKey() {
  return ['v1', '/v1/observability/spans/evaluations/search', 'POST'] as const
}

export function getPostV1ObservabilitySpansEvaluationsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilitySpansEvaluationsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.spans.evaluations.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilitySpansEvaluationsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[0]
          options?: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilitySpansEvaluationsSearchMutationOptions<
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

export function getPostV1ObservabilitySpansEvaluationsSearchLatestMutationKey() {
  return ['v1', '/v1/observability/spans/evaluations/search/latest', 'POST'] as const
}

export function getPostV1ObservabilitySpansEvaluationsSearchLatestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilitySpansEvaluationsSearchLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.spans.evaluations.search.latest.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilitySpansEvaluationsSearchLatest<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[0]
          options?: Parameters<
            typeof client.v1.observability.spans.evaluations.search.latest.post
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
  const mutationDefaults = getPostV1ObservabilitySpansEvaluationsSearchLatestMutationOptions<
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

export function getPostV1ObservabilityPipelineResultsSearchMutationKey() {
  return ['v1', '/v1/observability/pipeline-results/search', 'POST'] as const
}

export function getPostV1ObservabilityPipelineResultsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.observability)['pipeline-results']['search']['post']>[0]
      options?: Parameters<
        (typeof client.v1.observability)['pipeline-results']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityPipelineResultsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['pipeline-results'].search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityPipelineResultsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>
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
            ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.observability)['pipeline-results']['search']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.observability)['pipeline-results']['search']['post']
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
  const mutationDefaults = getPostV1ObservabilityPipelineResultsSearchMutationOptions<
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

export function getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryKey(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
) {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}/results/fields', params] as const
}

export function getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryKey>
  >({
    queryKey: getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .pipelines(params)
        .results.fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityPipelinesPipelineIdResultsFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityPipelinesPipelineIdResultsFields<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityPipelinesPipelineIdResultsFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityTracesFieldsQueryKey() {
  return ['v1', '/v1/observability/traces/fields'] as const
}

export function getV1ObservabilityTracesFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.traces.fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityTracesFieldsQueryKey>
  >({
    queryKey: getV1ObservabilityTracesFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.traces.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityTracesFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.traces.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityTracesFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityTracesFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.traces.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityTracesFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityTracesTraceIdQueryKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
) {
  return ['v1', '/v1/observability/traces/{trace_id}', params] as const
}

export function getV1ObservabilityTracesTraceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.traces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityTracesTraceIdQueryKey>
  >({
    queryKey: getV1ObservabilityTracesTraceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .traces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityTracesTraceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityTracesTraceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityTracesTraceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityTracesTraceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityTracesTraceIdSpansQueryKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/traces/{trace_id}/spans', params, keyArgs] as const
}

export function getV1ObservabilityTracesTraceIdSpansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityTracesTraceIdSpansQueryKey>
  >({
    queryKey: getV1ObservabilityTracesTraceIdSpansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .traces(params)
        .spans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityTracesTraceIdSpans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityTracesTraceIdSpansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityTracesTraceIdSpans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdSpansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityTracesTraceIdSpansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityLogsFieldsQueryKey() {
  return ['v1', '/v1/observability/logs/fields'] as const
}

export function getV1ObservabilityLogsFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.logs.fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityLogsFieldsQueryKey>
  >({
    queryKey: getV1ObservabilityLogsFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.logs.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityLogsFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityLogsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.logs.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilityLogsFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityLogsFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityLogsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.logs.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilityLogsFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ObservabilitySpansFieldsQueryKey() {
  return ['v1', '/v1/observability/spans/fields'] as const
}

export function getV1ObservabilitySpansFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.spans.fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilitySpansFieldsQueryKey>
  >({
    queryKey: getV1ObservabilitySpansFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.spans.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilitySpansFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.spans.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilitySpansFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilitySpansFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.spans.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilitySpansFieldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ObservabilitySpansEvaluationsFieldsQueryKey() {
  return ['v1', '/v1/observability/spans/evaluations/fields'] as const
}

export function getV1ObservabilitySpansEvaluationsFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.spans.evaluations.fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsQueryKey>
  >({
    queryKey: getV1ObservabilitySpansEvaluationsFieldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.spans.evaluations.fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilitySpansEvaluationsFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.spans.evaluations.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilitySpansEvaluationsFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilitySpansEvaluationsFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.spans.evaluations.fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilitySpansEvaluationsFieldsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityTracesFieldsFieldNameOptionsQueryKey(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/traces/fields/{field_name}/options', params, keyArgs] as const
}

export function getV1ObservabilityTracesFieldsFieldNameOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityTracesFieldsFieldNameOptionsQueryKey>
  >({
    queryKey: getV1ObservabilityTracesFieldsFieldNameOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.traces
        .fields(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityTracesFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityTracesFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityTracesFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityTracesFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityLogsFieldsFieldNameOptionsQueryKey(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/logs/fields/{field_name}/options', params, keyArgs] as const
}

export function getV1ObservabilityLogsFieldsFieldNameOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityLogsFieldsFieldNameOptionsQueryKey>
  >({
    queryKey: getV1ObservabilityLogsFieldsFieldNameOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.logs
        .fields(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityLogsFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityLogsFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.logs.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityLogsFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityLogsFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityLogsFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.logs.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityLogsFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilitySpansFieldsFieldNameOptionsQueryKey(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/spans/fields/{field_name}/options', params, keyArgs] as const
}

export function getV1ObservabilitySpansFieldsFieldNameOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilitySpansFieldsFieldNameOptionsQueryKey>
  >({
    queryKey: getV1ObservabilitySpansFieldsFieldNameOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.spans
        .fields(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilitySpansFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilitySpansFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilitySpansFieldsFieldNameOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilitySpansFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryKey(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/spans/evaluations/fields/{field_name}/options',
    params,
    keyArgs,
  ] as const
}

export function getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryKey>
  >({
    queryKey: getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.spans.evaluations
        .fields(params)
        .options.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilitySpansEvaluationsFieldsFieldNameOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilitySpansEvaluationsFieldsFieldNameOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityTracesTraceIdSpansSpanIdQueryKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/traces/{trace_id}/spans/{span_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1ObservabilityTracesTraceIdSpansSpanIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityTracesTraceIdSpansSpanIdQueryKey>
  >({
    queryKey: getV1ObservabilityTracesTraceIdSpansSpanIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .traces(params)
        .spans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityTracesTraceIdSpansSpanId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdSpansSpanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityTracesTraceIdSpansSpanIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityTracesTraceIdSpansSpanId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityTracesTraceIdSpansSpanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityTracesTraceIdSpansSpanIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityProjectsQueryKey(
  options?: Parameters<typeof client.v1.observability.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/projects', keyArgs] as const
}

export function getV1ObservabilityProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.observability.projects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityProjectsQueryKey>
  >({
    queryKey: getV1ObservabilityProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilityProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilityProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ObservabilityProjectsProjectSlugQueryKey(
  params: Parameters<typeof client.v1.observability.projects>[0],
) {
  return ['v1', '/v1/observability/projects/{project_slug}', params] as const
}

export function getV1ObservabilityProjectsProjectSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityProjectsProjectSlugQueryKey>
  >({
    queryKey: getV1ObservabilityProjectsProjectSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityProjectsProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsProjectSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityProjectsProjectSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityProjectsProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsProjectSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityProjectsProjectSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryKey(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/projects/{project_slug}/evaluations_v2',
    params,
    keyArgs,
  ] as const
}

export function getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryKey>
  >({
    queryKey: getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .projects(params)
        .evaluations_v2.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityProjectsProjectSlugEvaluationsV2<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityProjectsProjectSlugEvaluationsV2<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityProjectsProjectSlugEvaluationsV2QueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityEvaluationsV2EvaluationSlugQueryKey(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
) {
  return ['v1', '/v1/observability/evaluations_v2/{evaluation_slug}', params] as const
}

export function getV1ObservabilityEvaluationsV2EvaluationSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityEvaluationsV2EvaluationSlugQueryKey>
  >({
    queryKey: getV1ObservabilityEvaluationsV2EvaluationSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .evaluations_v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityEvaluationsV2EvaluationSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationsV2EvaluationSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityEvaluationsV2EvaluationSlugQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityEvaluationsV2EvaluationSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationsV2EvaluationSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityEvaluationsV2EvaluationSlugQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchMutationKey() {
  return ['v1', '/v1/observability/evaluations_v2/{evaluation_slug}/runs/search', 'POST'] as const
}

export function getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.evaluations_v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability
        .evaluations_v2(params)
        .runs.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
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
    getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchMutationOptions<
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

export function getPostV1ObservabilityEvaluationRunsV2SearchMutationKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/search', 'POST'] as const
}

export function getPostV1ObservabilityEvaluationRunsV2SearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>[0]
      options?: Parameters<
        (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityEvaluationRunsV2SearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'].search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityEvaluationRunsV2Search<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>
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
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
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
  const mutationDefaults = getPostV1ObservabilityEvaluationRunsV2SearchMutationOptions<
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

export function getV1ObservabilityEvaluationRunsV2RunIdQueryKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
) {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}', params] as const
}

export function getV1ObservabilityEvaluationRunsV2RunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdQueryKey>
  >({
    queryKey: getV1ObservabilityEvaluationRunsV2RunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityEvaluationRunsV2RunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityEvaluationRunsV2RunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
) {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/statistics', params] as const
}

export function getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryKey>
  >({
    queryKey: getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'](
        params,
      ).statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityEvaluationRunsV2RunIdStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityEvaluationRunsV2RunIdStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeMutationKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/statistics/compute', 'POST'] as const
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['statistics']['compute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['statistics']['compute']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['statistics']['compute']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['statistics']['compute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'](
        params,
      ).statistics.compute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['statistics']['compute']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['statistics']['compute']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['statistics']['compute']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['statistics']['compute']['post']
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
    getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeMutationOptions<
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

export function getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
) {
  return [
    'v1',
    '/v1/observability/evaluation-runs_v2/{run_id}/records/{record_id}',
    params,
    params2,
  ] as const
}

export function getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryKey>
  >({
    queryKey: getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'](params)
        .records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchMutationKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/records/search', 'POST'] as const
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['records']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['records']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['records']['search']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['records']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability['evaluation-runs_v2'](
        params,
      ).records.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityEvaluationRunsV2RunIdRecordsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['records']['search']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['records']['search']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['records']['search']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['records']['search']['post']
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
  const mutationDefaults = getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchMutationOptions<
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

export function getV1ObservabilityOptimizationsQueryKey(
  options?: Parameters<typeof client.v1.observability.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/optimizations', keyArgs] as const
}

export function getV1ObservabilityOptimizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.observability.optimizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityOptimizationsQueryKey>
  >({
    queryKey: getV1ObservabilityOptimizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.optimizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityOptimizationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityOptimizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.optimizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityOptimizationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityOptimizationsOptimizationIdQueryKey(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
) {
  return ['v1', '/v1/observability/optimizations/{optimization_id}', params] as const
}

export function getV1ObservabilityOptimizationsOptimizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.optimizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdQueryKey>
  >({
    queryKey: getV1ObservabilityOptimizationsOptimizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .optimizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityOptimizationsOptimizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityOptimizationsOptimizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityOptimizationsOptimizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.optimizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityOptimizationsOptimizationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityOptimizationsOptimizationIdTrialsQueryKey(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/optimizations/{optimization_id}/trials',
    params,
    keyArgs,
  ] as const
}

export function getV1ObservabilityOptimizationsOptimizationIdTrialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdTrialsQueryKey>
  >({
    queryKey: getV1ObservabilityOptimizationsOptimizationIdTrialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .optimizations(params)
        .trials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityOptimizationsOptimizationIdTrials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdTrialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityOptimizationsOptimizationIdTrialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityOptimizationsOptimizationIdTrials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityOptimizationsOptimizationIdTrialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityOptimizationsOptimizationIdTrialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ObservabilityScorersQueryKey(
  options?: Parameters<typeof client.v1.observability.scorers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/scorers', keyArgs] as const
}

export function getV1ObservabilityScorersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.observability.scorers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityScorersQueryKey>
  >({
    queryKey: getV1ObservabilityScorersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability.scorers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityScorers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityScorersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.scorers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ObservabilityScorersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityScorers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityScorersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.observability.scorers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ObservabilityScorersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ObservabilityScorersMutationKey() {
  return ['v1', '/v1/observability/scorers', 'POST'] as const
}

export function getPostV1ObservabilityScorersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.scorers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.observability.scorers.post>[0]
      options?: Parameters<typeof client.v1.observability.scorers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObservabilityScorersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.scorers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ObservabilityScorers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.observability.scorers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.observability.scorers.post>[0]
          options?: Parameters<typeof client.v1.observability.scorers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ObservabilityScorersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ObservabilityScorersScorerSlugQueryKey(
  params: Parameters<typeof client.v1.observability.scorers>[0],
) {
  return ['v1', '/v1/observability/scorers/{scorer_slug}', params] as const
}

export function getV1ObservabilityScorersScorerSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObservabilityScorersScorerSlugQueryKey>
  >({
    queryKey: getV1ObservabilityScorersScorerSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.observability
        .scorers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ObservabilityScorersScorerSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityScorersScorerSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ObservabilityScorersScorerSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ObservabilityScorersScorerSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObservabilityScorersScorerSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ObservabilityScorersScorerSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1ObservabilityScorersScorerSlugMutationKey() {
  return ['v1', '/v1/observability/scorers/{scorer_slug}', 'PATCH'] as const
}

export function getPatchV1ObservabilityScorersScorerSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.observability.scorers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ObservabilityScorersScorerSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.observability.scorers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ObservabilityScorersScorerSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1ObservabilityScorersScorerSlugMutationOptions<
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

export function getV1ConnectorsQueryKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function getV1ConnectorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsQueryKey>
  >({
    queryKey: getV1ConnectorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Connectors<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Connectors<
  TData = Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConnectorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ConnectorsMutationKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function getPostV1ConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.connectors.post>[0]
          options?: Parameters<typeof client.v1.connectors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConnectorsConnectorIdOrNameAuthUrlQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/auth_url', params, keyArgs] as const
}

export function getV1ConnectorsConnectorIdOrNameAuthUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthUrlQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameAuthUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .auth_url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameAuthUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameAuthUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameAuthUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameAuthUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ConnectorsConnectorIdShareMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/share', 'PUT'] as const
}

export function getPutV1ConnectorsConnectorIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConnectorsConnectorIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(params).share.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConnectorsConnectorIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ConnectorsConnectorIdShareMutationOptions<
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

export function getDeleteV1ConnectorsConnectorIdShareMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/share', 'DELETE'] as const
}

export function getDeleteV1ConnectorsConnectorIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectorsConnectorIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connectors(params).share.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsConnectorIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ConnectorsConnectorIdShareMutationOptions<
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

export function getPutV1ConnectorsConnectorIdOrganizationShareMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/organization/share', 'PUT'] as const
}

export function getPutV1ConnectorsConnectorIdOrganizationShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.connectors>['organization']['share']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ConnectorsConnectorIdOrganizationShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .organization.share.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ConnectorsConnectorIdOrganizationShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.connectors>['organization']['share']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.connectors>['organization']['share']['put']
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
  const mutationDefaults = getPutV1ConnectorsConnectorIdOrganizationShareMutationOptions<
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

export function getDeleteV1ConnectorsConnectorIdOrganizationShareMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/organization/share', 'DELETE'] as const
}

export function getDeleteV1ConnectorsConnectorIdOrganizationShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectorsConnectorIdOrganizationShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .organization.share.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsConnectorIdOrganizationShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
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
  const mutationDefaults = getDeleteV1ConnectorsConnectorIdOrganizationShareMutationOptions<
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

export function getPostV1ConnectorsConnectorIdConsumerScopeActivateMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/{consumer_scope}/activate', 'POST'] as const
}

export function getPostV1ConnectorsConnectorIdConsumerScopeActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsConnectorIdConsumerScopeActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)(params2)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectorsConnectorIdConsumerScopeActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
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
  const mutationDefaults = getPostV1ConnectorsConnectorIdConsumerScopeActivateMutationOptions<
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

export function getPostV1ConnectorsConnectorIdConsumerScopeDeactivateMutationKey() {
  return ['v1', '/v1/connectors/{connector_id}/{consumer_scope}/deactivate', 'POST'] as const
}

export function getPostV1ConnectorsConnectorIdConsumerScopeDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsConnectorIdConsumerScopeDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)(params2)
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectorsConnectorIdConsumerScopeDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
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
  const mutationDefaults = getPostV1ConnectorsConnectorIdConsumerScopeDeactivateMutationOptions<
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

export function getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallMutationKey() {
  return ['v1', '/v1/connectors/{connector_id_or_name}/tools/{tool_name}/call', 'POST'] as const
}

export function getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>['tools']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .tools(params2)
        .call.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectorsConnectorIdOrNameToolsToolNameCall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>['tools']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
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
  const mutationDefaults = getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallMutationOptions<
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

export function getV1ConnectorsConnectorIdOrNameToolsQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/tools', params, keyArgs] as const
}

export function getV1ConnectorsConnectorIdOrNameToolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameToolsQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameToolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .tools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameTools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameToolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameTools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameToolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
) {
  return ['v1', '/v1/connectors/{connector_id_or_name}/authentication_methods', params] as const
}

export function getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .authentication_methods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameAuthenticationMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['authentication_methods']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameAuthenticationMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['authentication_methods']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameAuthenticationMethodsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/organization/credentials',
    params,
    keyArgs,
  ] as const
}

export function getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .organization.credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameOrganizationCredentials<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameOrganizationCredentials<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameOrganizationCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/workspace/credentials',
    params,
    keyArgs,
  ] as const
}

export function getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .workspace.credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameWorkspaceCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameWorkspaceCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameWorkspaceCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ConnectorsConnectorIdOrNameUserCredentialsQueryKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/user/credentials', params, keyArgs] as const
}

export function getV1ConnectorsConnectorIdOrNameUserCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConnectorsConnectorIdOrNameUserCredentialsQueryKey>
  >({
    queryKey: getV1ConnectorsConnectorIdOrNameUserCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .user.credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ConnectorsConnectorIdOrNameUserCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameUserCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameUserCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ConnectorsConnectorIdOrNameUserCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConnectorsConnectorIdOrNameUserCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ConnectorsConnectorIdOrNameUserCredentialsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsMutationKey() {
  return ['v1', '/v1/connectors/{connector_id_or_name}/user/credentials', 'DELETE'] as const
}

export function getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.connectors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)
        .user.credentials.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsConnectorIdOrNameUserCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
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
  const mutationDefaults = getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsMutationOptions<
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

export function getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    'POST',
  ] as const
}

export function getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)(params2)
        .credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ConnectorsConnectorIdOrNameConsumerScopeCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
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
    getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationOptions<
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

export function getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    'PATCH',
  ] as const
}

export function getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)(params2)
        .credentials.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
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
    getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsMutationOptions<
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

export function getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameMutationKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials/{credentials_name}',
    'DELETE',
  ] as const
}

export function getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .connectors(params)(params2)
        .credentials(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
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
    getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameMutationOptions<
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

export function getV1AudioVoicesQueryKey(
  options?: Parameters<typeof client.v1.audio.voices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/voices', keyArgs] as const
}

export function getV1AudioVoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.audio.voices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioVoicesQueryKey>
  >({
    queryKey: getV1AudioVoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioVoices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audio.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AudioVoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AudioVoices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audio.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AudioVoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AudioVoicesMutationKey() {
  return ['v1', '/v1/audio/voices', 'POST'] as const
}

export function getPostV1AudioVoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.voices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.audio.voices.post>[0]
      options?: Parameters<typeof client.v1.audio.voices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioVoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.voices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.voices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.audio.voices.post>[0]
          options?: Parameters<typeof client.v1.audio.voices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioVoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudioVoicesVoiceIdQueryKey(
  params: Parameters<typeof client.v1.audio.voices>[0],
) {
  return ['v1', '/v1/audio/voices/{voice_id}', params] as const
}

export function getV1AudioVoicesVoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.voices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioVoicesVoiceIdQueryKey>
  >({
    queryKey: getV1AudioVoicesVoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .voices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioVoicesVoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesVoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioVoicesVoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioVoicesVoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesVoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioVoicesVoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AudioVoicesVoiceIdMutationKey() {
  return ['v1', '/v1/audio/voices/{voice_id}', 'DELETE'] as const
}

export function getDeleteV1AudioVoicesVoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.voices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AudioVoicesVoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.voices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AudioVoicesVoiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AudioVoicesVoiceIdMutationKey() {
  return ['v1', '/v1/audio/voices/{voice_id}', 'PATCH'] as const
}

export function getPatchV1AudioVoicesVoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.voices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AudioVoicesVoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.voices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AudioVoicesVoiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AudioVoicesVoiceIdSampleQueryKey(
  params: Parameters<typeof client.v1.audio.voices>[0],
) {
  return ['v1', '/v1/audio/voices/{voice_id}/sample', params] as const
}

export function getV1AudioVoicesVoiceIdSampleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.voices>['sample']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioVoicesVoiceIdSampleQueryKey>
  >({
    queryKey: getV1AudioVoicesVoiceIdSampleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .voices(params)
        .sample.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioVoicesVoiceIdSample<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesVoiceIdSampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['sample']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioVoicesVoiceIdSampleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioVoicesVoiceIdSample<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioVoicesVoiceIdSampleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['sample']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioVoicesVoiceIdSampleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AudioSessionsMutationKey() {
  return ['v1', '/v1/audio/sessions', 'POST'] as const
}

export function getPostV1AudioSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.audio.sessions.post>[0]
      options?: Parameters<typeof client.v1.audio.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.audio.sessions.post>[0]
          options?: Parameters<typeof client.v1.audio.sessions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudioSessionsSessionIdQueryKey(
  params: Parameters<typeof client.v1.audio.sessions>[0],
) {
  return ['v1', '/v1/audio/sessions/{session_id}', params] as const
}

export function getV1AudioSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioSessionsSessionIdQueryKey>
  >({
    queryKey: getV1AudioSessionsSessionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AudioSessionsSessionIdMutationKey() {
  return ['v1', '/v1/audio/sessions/{session_id}', 'DELETE'] as const
}

export function getDeleteV1AudioSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AudioSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AudioSessionsSessionIdMutationOptions<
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

export function getPatchV1AudioSessionsSessionIdMutationKey() {
  return ['v1', '/v1/audio/sessions/{session_id}', 'PATCH'] as const
}

export function getPatchV1AudioSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AudioSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.sessions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AudioSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AudioAgentsQueryKey(
  options?: Parameters<typeof client.v1.audio.agents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents', keyArgs] as const
}

export function getV1AudioAgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.audio.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioAgentsQueryKey>
  >({
    queryKey: getV1AudioAgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioAgents<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audio.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AudioAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AudioAgents<
  TData = Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.audio.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AudioAgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AudioAgentsMutationKey() {
  return ['v1', '/v1/audio/agents', 'POST'] as const
}

export function getPostV1AudioAgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.audio.agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.audio.agents.post>[0]
      options?: Parameters<typeof client.v1.audio.agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AudioAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AudioAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.audio.agents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.audio.agents.post>[0]
          options?: Parameters<typeof client.v1.audio.agents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AudioAgentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AudioAgentsAgentIdQueryKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}', params, keyArgs] as const
}

export function getV1AudioAgentsAgentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioAgentsAgentIdQueryKey>
  >({
    queryKey: getV1AudioAgentsAgentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioAgentsAgentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1AudioAgentsAgentIdMutationKey() {
  return ['v1', '/v1/audio/agents/{agent_id}', 'PUT'] as const
}

export function getPutV1AudioAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AudioAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.agents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AudioAgentsAgentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1AudioAgentsAgentIdMutationKey() {
  return ['v1', '/v1/audio/agents/{agent_id}', 'DELETE'] as const
}

export function getDeleteV1AudioAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.audio.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AudioAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.audio.agents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AudioAgentsAgentIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AudioAgentsAgentIdVersionsQueryKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}/versions', params, keyArgs] as const
}

export function getV1AudioAgentsAgentIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioAgentsAgentIdVersionsQueryKey>
  >({
    queryKey: getV1AudioAgentsAgentIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .agents(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioAgentsAgentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioAgentsAgentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioAgentsAgentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioAgentsAgentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AudioAgentsAgentIdSessionsQueryKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}/sessions', params, keyArgs] as const
}

export function getV1AudioAgentsAgentIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AudioAgentsAgentIdSessionsQueryKey>
  >({
    queryKey: getV1AudioAgentsAgentIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.audio
        .agents(params)
        .sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AudioAgentsAgentIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AudioAgentsAgentIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AudioAgentsAgentIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AudioAgentsAgentIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AudioAgentsAgentIdSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2AudioVoicesQueryKey(
  options?: Parameters<typeof client.v2.audio.voices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/voices', keyArgs] as const
}

export function getV2AudioVoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.voices.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.voices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioVoicesQueryKey>
  >({
    queryKey: getV2AudioVoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AudioVoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioVoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioVoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioVoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioVoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioVoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdHistoryQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/history', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdHistoryQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkflowsExecutionsExecutionIdSignalsMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/signals', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdSignalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdSignalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .signals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdSignals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['signals']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdSignalsMutationOptions<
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

export function getPostV1WorkflowsExecutionsExecutionIdQueriesMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/queries', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .queries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdQueries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['queries']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdQueriesMutationOptions<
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

export function getPostV1WorkflowsExecutionsExecutionIdTerminateMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/terminate', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdTerminateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdTerminateMutationOptions<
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

export function getPostV1WorkflowsExecutionsTerminateMutationKey() {
  return ['v1', '/v1/workflows/executions/terminate', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsTerminateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.executions.terminate.post>[0]
      options?: Parameters<typeof client.v1.workflows.executions.terminate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsTerminateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.executions.terminate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsTerminate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.executions.terminate.post>[0]
          options?: Parameters<typeof client.v1.workflows.executions.terminate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsExecutionsTerminateMutationOptions<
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

export function getPostV1WorkflowsExecutionsExecutionIdCancelMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/cancel', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['cancel']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdCancelMutationOptions<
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

export function getPostV1WorkflowsExecutionsCancelMutationKey() {
  return ['v1', '/v1/workflows/executions/cancel', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.executions.cancel.post>[0]
      options?: Parameters<typeof client.v1.workflows.executions.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.executions.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.executions.cancel.post>[0]
          options?: Parameters<typeof client.v1.workflows.executions.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsExecutionsCancelMutationOptions<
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

export function getPostV1WorkflowsExecutionsExecutionIdResetMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/reset', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.executions(params).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['reset']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdResetMutationOptions<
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

export function getPostV1WorkflowsExecutionsExecutionIdUpdatesMutationKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/updates', 'POST'] as const
}

export function getPostV1WorkflowsExecutionsExecutionIdUpdatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.executions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsExecutionsExecutionIdUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .updates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsExecutionsExecutionIdUpdates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.executions>['updates']['post']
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
  const mutationDefaults = getPostV1WorkflowsExecutionsExecutionIdUpdatesMutationOptions<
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

export function getV1WorkflowsExecutionsExecutionIdTraceInfoQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/info', params] as const
}

export function getV1WorkflowsExecutionsExecutionIdTraceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceInfoQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdTraceInfoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .trace.info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdTraceInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdTraceInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceInfoQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdTraceOtelQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/otel', params] as const
}

export function getV1WorkflowsExecutionsExecutionIdTraceOtelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceOtelQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdTraceOtelQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .trace.otel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdTraceOtel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceOtelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceOtelQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdTraceOtel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceOtelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceOtelQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/summary', params] as const
}

export function getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .trace.summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdTraceSummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdTraceSummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceSummaryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdTraceEventsQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/events', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdTraceEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceEventsQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdTraceEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .trace.events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdTraceEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdTraceEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdTraceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdTraceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdStreamQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/stream', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdStreamQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdStreamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdStreamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdLogsQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/logs', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsExecutionsExecutionIdLogsStreamQueryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/logs/stream', params, keyArgs] as const
}

export function getV1WorkflowsExecutionsExecutionIdLogsStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsStreamQueryKey>
  >({
    queryKey: getV1WorkflowsExecutionsExecutionIdLogsStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .executions(params)
        .logs.stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsExecutionsExecutionIdLogsStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdLogsStreamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsExecutionsExecutionIdLogsStream<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsExecutionsExecutionIdLogsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsExecutionsExecutionIdLogsStreamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsWorkflowNameMetricsQueryKey(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/{workflow_name}/metrics', params, keyArgs] as const
}

export function getV1WorkflowsWorkflowNameMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsWorkflowNameMetricsQueryKey>
  >({
    queryKey: getV1WorkflowsWorkflowNameMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workflows(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsWorkflowNameMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsWorkflowNameMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsWorkflowNameMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsWorkflowNameMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsWorkflowNameMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsWorkflowNameMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsRunsQueryKey(
  options?: Parameters<typeof client.v1.workflows.runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/runs', keyArgs] as const
}

export function getV1WorkflowsRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.runs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workflows.runs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsRunsQueryKey>
  >({
    queryKey: getV1WorkflowsRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.runs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.runs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkflowsRunsRunIdQueryKey(
  params: Parameters<typeof client.v1.workflows.runs>[0],
) {
  return ['v1', '/v1/workflows/runs/{run_id}', params] as const
}

export function getV1WorkflowsRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsRunsRunIdQueryKey>
  >({
    queryKey: getV1WorkflowsRunsRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .runs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsRunsRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsRunsRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsRunsRunIdHistoryQueryKey(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/runs/{run_id}/history', params, keyArgs] as const
}

export function getV1WorkflowsRunsRunIdHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsRunsRunIdHistoryQueryKey>
  >({
    queryKey: getV1WorkflowsRunsRunIdHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .runs(params)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsRunsRunIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsRunIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsRunsRunIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsRunsRunIdHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRunsRunIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsRunsRunIdHistoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsSchedulesQueryKey(
  options?: Parameters<typeof client.v1.workflows.schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/schedules', keyArgs] as const
}

export function getV1WorkflowsSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workflows.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsSchedulesQueryKey>
  >({
    queryKey: getV1WorkflowsSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsSchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WorkflowsSchedulesMutationKey() {
  return ['v1', '/v1/workflows/schedules', 'POST'] as const
}

export function getPostV1WorkflowsSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.schedules.post>[0]
      options?: Parameters<typeof client.v1.workflows.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.schedules.post>[0]
          options?: Parameters<typeof client.v1.workflows.schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WorkflowsSchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
) {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', params] as const
}

export function getV1WorkflowsSchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsSchedulesScheduleIdQueryKey>
  >({
    queryKey: getV1WorkflowsSchedulesScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsSchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsSchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsSchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsSchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1WorkflowsSchedulesScheduleIdMutationKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', 'DELETE'] as const
}

export function getDeleteV1WorkflowsSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkflowsSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WorkflowsSchedulesScheduleIdMutationOptions<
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

export function getPatchV1WorkflowsSchedulesScheduleIdMutationKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', 'PATCH'] as const
}

export function getPatchV1WorkflowsSchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkflowsSchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.schedules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1WorkflowsSchedulesScheduleIdMutationOptions<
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

export function getPostV1WorkflowsSchedulesScheduleIdPauseMutationKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/pause', 'POST'] as const
}

export function getPostV1WorkflowsSchedulesScheduleIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsSchedulesScheduleIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.schedules(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsSchedulesScheduleIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsSchedulesScheduleIdPauseMutationOptions<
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

export function getPostV1WorkflowsSchedulesScheduleIdResumeMutationKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/resume', 'POST'] as const
}

export function getPostV1WorkflowsSchedulesScheduleIdResumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsSchedulesScheduleIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.schedules(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsSchedulesScheduleIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.schedules>['resume']['post']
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
  const mutationDefaults = getPostV1WorkflowsSchedulesScheduleIdResumeMutationOptions<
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

export function getPostV1WorkflowsSchedulesScheduleIdTriggerMutationKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/trigger', 'POST'] as const
}

export function getPostV1WorkflowsSchedulesScheduleIdTriggerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsSchedulesScheduleIdTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .schedules(params)
        .trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsSchedulesScheduleIdTrigger<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']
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
  const mutationDefaults = getPostV1WorkflowsSchedulesScheduleIdTriggerMutationOptions<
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

export function getV1WorkflowsEventsStreamQueryKey(
  options?: Parameters<typeof client.v1.workflows.events.stream.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/events/stream', keyArgs] as const
}

export function getV1WorkflowsEventsStreamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.workflows.events.stream.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsEventsStreamQueryKey>
  >({
    queryKey: getV1WorkflowsEventsStreamQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.events.stream.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsEventsStream<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsEventsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.events.stream.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsEventsStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsEventsStream<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsEventsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.events.stream.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsEventsStreamQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkflowsEventsListQueryKey(
  options?: Parameters<typeof client.v1.workflows.events.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/events/list', keyArgs] as const
}

export function getV1WorkflowsEventsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workflows.events.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsEventsListQueryKey>
  >({
    queryKey: getV1WorkflowsEventsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.events.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsEventsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsEventsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.events.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsEventsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsEventsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsEventsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.events.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsEventsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WorkflowsDeploymentsDeploymentIdUnhardenMutationKey() {
  return ['v1', '/v1/workflows/deployments/{deployment_id}/unharden', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsDeploymentIdUnhardenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsDeploymentIdUnhardenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .unharden.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeploymentsDeploymentIdUnharden<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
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
  const mutationDefaults = getPostV1WorkflowsDeploymentsDeploymentIdUnhardenMutationOptions<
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

export function getV1WorkflowsDeploymentsQueryKey(
  options?: Parameters<typeof client.v1.workflows.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments', keyArgs] as const
}

export function getV1WorkflowsDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workflows.deployments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WorkflowsDeploymentsMutationKey() {
  return ['v1', '/v1/workflows/deployments', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.deployments.post>[0]
      options?: Parameters<typeof client.v1.workflows.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.deployments.post>[0]
          options?: Parameters<typeof client.v1.workflows.deployments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsDeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WorkflowsDeploymentsNameQueryKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}', params, keyArgs] as const
}

export function getV1WorkflowsDeploymentsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsNameQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeploymentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsDeploymentsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeploymentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsDeploymentsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1WorkflowsDeploymentsNameMutationKey() {
  return ['v1', '/v1/workflows/deployments/{name}', 'DELETE'] as const
}

export function getDeleteV1WorkflowsDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WorkflowsDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.deployments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WorkflowsDeploymentsNameMutationOptions<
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

export function getPatchV1WorkflowsDeploymentsNameMutationKey() {
  return ['v1', '/v1/workflows/deployments/{name}', 'PATCH'] as const
}

export function getPatchV1WorkflowsDeploymentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1WorkflowsDeploymentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.deployments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1WorkflowsDeploymentsNameMutationOptions<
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

export function getPostV1WorkflowsDeploymentsNameStopMutationKey() {
  return ['v1', '/v1/workflows/deployments/{name}/stop', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsNameStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsNameStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.deployments(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeploymentsNameStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['stop']['post']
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
  const mutationDefaults = getPostV1WorkflowsDeploymentsNameStopMutationOptions<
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

export function getPostV1WorkflowsDeploymentsNameStartMutationKey() {
  return ['v1', '/v1/workflows/deployments/{name}/start', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsNameStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsNameStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeploymentsNameStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['start']['post']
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
  const mutationDefaults = getPostV1WorkflowsDeploymentsNameStartMutationOptions<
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

export function getPostV1WorkflowsDeploymentsNameRestartMutationKey() {
  return ['v1', '/v1/workflows/deployments/{name}/restart', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsNameRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsNameRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeploymentsNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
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
  const mutationDefaults = getPostV1WorkflowsDeploymentsNameRestartMutationOptions<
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

export function getV1WorkflowsDeploymentsNameWorkersQueryKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/workers', params, keyArgs] as const
}

export function getV1WorkflowsDeploymentsNameWorkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsNameWorkersQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsNameWorkersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .workers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeploymentsNameWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsDeploymentsNameWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeploymentsNameWorkers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameWorkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsDeploymentsNameWorkersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsDeploymentsNameArchiveQueryKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
) {
  return ['v1', '/v1/workflows/deployments/{name}/archive', params] as const
}

export function getV1WorkflowsDeploymentsNameArchiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsNameArchiveQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsNameArchiveQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeploymentsNameArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameArchiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsDeploymentsNameArchiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeploymentsNameArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameArchiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsDeploymentsNameArchiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1WorkflowsDeploymentsArchivesMutationKey() {
  return ['v1', '/v1/workflows/deployments/archives', 'POST'] as const
}

export function getPostV1WorkflowsDeploymentsArchivesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.deployments.archives.post>[0]
      options?: Parameters<typeof client.v1.workflows.deployments.archives.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsDeploymentsArchivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.deployments.archives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsDeploymentsArchives<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.deployments.archives.post>[0]
          options?: Parameters<typeof client.v1.workflows.deployments.archives.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsDeploymentsArchivesMutationOptions<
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

export function getV1WorkflowsDeploymentsNameLogsQueryKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/logs', params, keyArgs] as const
}

export function getV1WorkflowsDeploymentsNameLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsNameLogsQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsNameLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeploymentsNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsDeploymentsNameLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeploymentsNameLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsDeploymentsNameLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsDeploymentsNameLogsStreamQueryKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/logs/stream', params, keyArgs] as const
}

export function getV1WorkflowsDeploymentsNameLogsStreamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsDeploymentsNameLogsStreamQueryKey>
  >({
    queryKey: getV1WorkflowsDeploymentsNameLogsStreamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .deployments(params)
        .logs.stream.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsDeploymentsNameLogsStream<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameLogsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsDeploymentsNameLogsStreamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsDeploymentsNameLogsStream<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsDeploymentsNameLogsStreamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsDeploymentsNameLogsStreamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WorkflowsQueryKey(options?: Parameters<typeof client.v1.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows', keyArgs] as const
}

export function getV1WorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsQueryKey>
  >({
    queryKey: getV1WorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Workflows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Workflows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WorkflowsRegistrationsQueryKey(
  options?: Parameters<typeof client.v1.workflows.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/registrations', keyArgs] as const
}

export function getV1WorkflowsRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.workflows.registrations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsRegistrationsQueryKey>
  >({
    queryKey: getV1WorkflowsRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WorkflowsRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.workflows.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WorkflowsRegistrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WorkflowsWorkflowIdentifierExecuteMutationKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/execute', 'POST'] as const
}

export function getPostV1WorkflowsWorkflowIdentifierExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsWorkflowIdentifierExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(params).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsWorkflowIdentifierExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsWorkflowIdentifierExecuteMutationOptions<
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

export function getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteMutationKey() {
  return ['v1', '/v1/workflows/registrations/{workflow_registration_id}/execute', 'POST'] as const
}

export function getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows
        .registrations(params)
        .execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsRegistrationsWorkflowRegistrationIdExecute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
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
    getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteMutationOptions<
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

export function getV1WorkflowsWorkflowIdentifierQueryKey(
  params: Parameters<typeof client.v1.workflows>[0],
) {
  return ['v1', '/v1/workflows/{workflow_identifier}', params] as const
}

export function getV1WorkflowsWorkflowIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsWorkflowIdentifierQueryKey>
  >({
    queryKey: getV1WorkflowsWorkflowIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsWorkflowIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsWorkflowIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsWorkflowIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsWorkflowIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsWorkflowIdentifierQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsWorkflowIdentifierQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkflowsWorkflowIdentifierMutationKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkflowsWorkflowIdentifierMutationOptions<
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

export function getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryKey(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/registrations/{workflow_registration_id}', params, keyArgs] as const
}

export function getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryKey>
  >({
    queryKey: getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.workflows
        .registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WorkflowsRegistrationsWorkflowRegistrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WorkflowsRegistrationsWorkflowRegistrationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WorkflowsRegistrationsWorkflowRegistrationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1WorkflowsArchiveMutationKey() {
  return ['v1', '/v1/workflows/archive', 'PUT'] as const
}

export function getPutV1WorkflowsArchiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.archive.put>[0]
      options?: Parameters<typeof client.v1.workflows.archive.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.archive.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.archive.put>[0]
          options?: Parameters<typeof client.v1.workflows.archive.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkflowsArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1WorkflowsUnarchiveMutationKey() {
  return ['v1', '/v1/workflows/unarchive', 'PUT'] as const
}

export function getPutV1WorkflowsUnarchiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.workflows.unarchive.put>[0]
      options?: Parameters<typeof client.v1.workflows.unarchive.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows.unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsUnarchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.workflows.unarchive.put>[0]
          options?: Parameters<typeof client.v1.workflows.unarchive.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkflowsUnarchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1WorkflowsWorkflowIdentifierTagsMutationKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/tags', 'POST'] as const
}

export function getPostV1WorkflowsWorkflowIdentifierTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WorkflowsWorkflowIdentifierTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1WorkflowsWorkflowIdentifierTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WorkflowsWorkflowIdentifierTagsMutationOptions<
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

export function getPutV1WorkflowsWorkflowIdentifierArchiveMutationKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/archive', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowIdentifierArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowIdentifierArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(params).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowIdentifierArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkflowsWorkflowIdentifierArchiveMutationOptions<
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

export function getPutV1WorkflowsWorkflowIdentifierUnarchiveMutationKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/unarchive', 'PUT'] as const
}

export function getPutV1WorkflowsWorkflowIdentifierUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WorkflowsWorkflowIdentifierUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.workflows(params).unarchive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1WorkflowsWorkflowIdentifierUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1WorkflowsWorkflowIdentifierUnarchiveMutationOptions<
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

export function getV1RagIngestionPipelineConfigurationsQueryKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations'] as const
}

export function getV1RagIngestionPipelineConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RagIngestionPipelineConfigurationsQueryKey>
  >({
    queryKey: getV1RagIngestionPipelineConfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.rag.ingestion_pipeline_configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1RagIngestionPipelineConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RagIngestionPipelineConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RagIngestionPipelineConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RagIngestionPipelineConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RagIngestionPipelineConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RagIngestionPipelineConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1RagIngestionPipelineConfigurationsMutationKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations', 'PUT'] as const
}

export function getPutV1RagIngestionPipelineConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[0]
      options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RagIngestionPipelineConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rag.ingestion_pipeline_configurations.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RagIngestionPipelineConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[0]
          options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1RagIngestionPipelineConfigurationsMutationOptions<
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

export function getPutV1RagIngestionPipelineConfigurationsIdRunInfoMutationKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations/{id}/run_info', 'PUT'] as const
}

export function getPutV1RagIngestionPipelineConfigurationsIdRunInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RagIngestionPipelineConfigurationsIdRunInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rag
        .ingestion_pipeline_configurations(params)
        .run_info.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RagIngestionPipelineConfigurationsIdRunInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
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
  const mutationDefaults = getPutV1RagIngestionPipelineConfigurationsIdRunInfoMutationOptions<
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

export function getV1ContextSearchIndexesQueryKey(
  options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/context/search-indexes', keyArgs] as const
}

export function getV1ContextSearchIndexesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ContextSearchIndexesQueryKey>
  >({
    queryKey: getV1ContextSearchIndexesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.context['search-indexes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ContextSearchIndexes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ContextSearchIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ContextSearchIndexes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ContextSearchIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ContextSearchIndexesMutationKey() {
  return ['v1', '/v1/context/search-indexes', 'POST'] as const
}

export function getPostV1ContextSearchIndexesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.context)['search-indexes']['post']>[0]
      options?: Parameters<(typeof client.v1.context)['search-indexes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.context)['search-indexes']['post']>[0]
          options?: Parameters<(typeof client.v1.context)['search-indexes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ContextSearchIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ContextSearchIndexesIndexNameQueryKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
) {
  return ['v1', '/v1/context/search-indexes/{index_name}', params] as const
}

export function getV1ContextSearchIndexesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ContextSearchIndexesIndexNameQueryKey>
  >({
    queryKey: getV1ContextSearchIndexesIndexNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ContextSearchIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ContextSearchIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ContextSearchIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ContextSearchIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ContextSearchIndexesIndexNameMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}', 'PUT'] as const
}

export function getPutV1ContextSearchIndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ContextSearchIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ContextSearchIndexesIndexNameMutationOptions<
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

export function getDeleteV1ContextSearchIndexesIndexNameMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}', 'DELETE'] as const
}

export function getDeleteV1ContextSearchIndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ContextSearchIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['delete']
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
  const mutationDefaults = getDeleteV1ContextSearchIndexesIndexNameMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameDocumentsMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/documents', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).documents.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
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
  const mutationDefaults = getPostV1ContextSearchIndexesIndexNameDocumentsMutationOptions<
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

export function getDeleteV1ContextSearchIndexesIndexNameDocumentsMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/documents', 'DELETE'] as const
}

export function getDeleteV1ContextSearchIndexesIndexNameDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ContextSearchIndexesIndexNameDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).documents.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ContextSearchIndexesIndexNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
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
  const mutationDefaults = getDeleteV1ContextSearchIndexesIndexNameDocumentsMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameSearchMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/search', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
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
  const mutationDefaults = getPostV1ContextSearchIndexesIndexNameSearchMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameNavigateMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/navigate', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameNavigateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameNavigateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).navigate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameNavigate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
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
  const mutationDefaults = getPostV1ContextSearchIndexesIndexNameNavigateMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameReadMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/read', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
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
  const mutationDefaults = getPostV1ContextSearchIndexesIndexNameReadMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameGrepMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/grep', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameGrepMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.context)['search-indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameGrepMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params).grep.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameGrep<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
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
  const mutationDefaults = getPostV1ContextSearchIndexesIndexNameGrepMutationOptions<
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

export function getV1ContextSearchIndexesIndexNameChunksChunkIdQueryKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
) {
  return [
    'v1',
    '/v1/context/search-indexes/{index_name}/chunks/{chunk_id}',
    params,
    params2,
  ] as const
}

export function getV1ContextSearchIndexesIndexNameChunksChunkIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ContextSearchIndexesIndexNameChunksChunkIdQueryKey>
  >({
    queryKey: getV1ContextSearchIndexesIndexNameChunksChunkIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.context['search-indexes'](params)
        .chunks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ContextSearchIndexesIndexNameChunksChunkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameChunksChunkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ContextSearchIndexesIndexNameChunksChunkIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ContextSearchIndexesIndexNameChunksChunkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameChunksChunkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ContextSearchIndexesIndexNameChunksChunkIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
) {
  return [
    'v1',
    '/v1/context/search-indexes/{index_name}/summary_field/{language}',
    params,
    params2,
  ] as const
}

export function getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryKey>
  >({
    queryKey: getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.context['search-indexes'](params)
        .summary_field(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ContextSearchIndexesIndexNameSummaryFieldLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/summary_field/{language}', 'PUT'] as const
}

export function getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params)
        .summary_field(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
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
  const mutationDefaults = getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationOptions<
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

export function getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/summary_field/{language}', 'POST'] as const
}

export function getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.context['search-indexes'](params)
        .summary_field(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['post']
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
    getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageMutationOptions<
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

export function getV1TriggersQueryKey(options?: Parameters<typeof client.v1.triggers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/triggers', keyArgs] as const
}

export function getV1TriggersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.triggers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TriggersQueryKey>
  >({
    queryKey: getV1TriggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.triggers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Triggers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Triggers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.triggers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TriggersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TriggersMutationKey() {
  return ['v1', '/v1/triggers', 'POST'] as const
}

export function getPostV1TriggersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.triggers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.triggers.post>[0]
      options?: Parameters<typeof client.v1.triggers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.triggers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.triggers.post>[0]
          options?: Parameters<typeof client.v1.triggers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TriggersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TriggersTriggerIdQueryKey(params: Parameters<typeof client.v1.triggers>[0]) {
  return ['v1', '/v1/triggers/{trigger_id}', params] as const
}

export function getV1TriggersTriggerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: Parameters<ReturnType<typeof client.v1.triggers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TriggersTriggerIdQueryKey>
  >({
    queryKey: getV1TriggersTriggerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .triggers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersTriggerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TriggersTriggerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersTriggerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.triggers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TriggersTriggerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1TriggersTriggerIdMutationKey() {
  return ['v1', '/v1/triggers/{trigger_id}', 'DELETE'] as const
}

export function getDeleteV1TriggersTriggerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.triggers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TriggersTriggerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.triggers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TriggersTriggerIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1TriggersTriggerIdEventsQueryKey(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/triggers/{trigger_id}/events', params, keyArgs] as const
}

export function getV1TriggersTriggerIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TriggersTriggerIdEventsQueryKey>
  >({
    queryKey: getV1TriggersTriggerIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .triggers(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TriggersTriggerIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersTriggerIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TriggersTriggerIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TriggersTriggerIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TriggersTriggerIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TriggersTriggerIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1WebhooksQueryKey() {
  return ['v1', '/v1/webhooks'] as const
}

export function getV1WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksQueryKey>
  >({
    queryKey: getV1WebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.webhooks.post>[0]
          options?: Parameters<typeof client.v1.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksWebhookIdQueryKey(params: Parameters<typeof client.v1.webhooks>[0]) {
  return ['v1', '/v1/webhooks/{webhook_id}', params] as const
}

export function getV1WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV1WebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksWebhookIdMutationKey() {
  return ['v1', '/v1/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV1WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1WebhooksWebhookIdSigningSecretQueryKey(
  params: Parameters<typeof client.v1.webhooks>[0],
) {
  return ['v1', '/v1/webhooks/{webhook_id}/signing-secret', params] as const
}

export function getV1WebhooksWebhookIdSigningSecretQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksWebhookIdSigningSecretQueryKey>
  >({
    queryKey: getV1WebhooksWebhookIdSigningSecretQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .webhooks(params)
        ['signing-secret'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1WebhooksWebhookIdSigningSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdSigningSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1WebhooksWebhookIdSigningSecretQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1WebhooksWebhookIdSigningSecret<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1WebhooksWebhookIdSigningSecretQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1WebhooksWebhookIdSigningSecretQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1UsersMeQueryKey() {
  return ['v1', '/v1/users/me'] as const
}

export function getV1UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeQueryKey>
  >({
    queryKey: getV1UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersMeOrganizationsQueryKey(
  options?: Parameters<typeof client.v1.users.me.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/me/organizations', keyArgs] as const
}

export function getV1UsersMeOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.organizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeOrganizationsQueryKey>
  >({
    queryKey: getV1UsersMeOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMeOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMeOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersMeWorkspacesQueryKey(
  options?: Parameters<typeof client.v1.users.me.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/me/workspaces', keyArgs] as const
}

export function getV1UsersMeWorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.me.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersMeWorkspacesQueryKey>
  >({
    queryKey: getV1UsersMeWorkspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.me.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersMeWorkspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersMeWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersMeWorkspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersMeWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.me.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersMeWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1WhoamiQueryKey() {
  return ['v1', '/v1/whoami'] as const
}

export function getV1WhoamiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.whoami.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WhoamiQueryKey>
  >({
    queryKey: getV1WhoamiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.whoami.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1WhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Whoami<
  TData = Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1WhoamiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.whoami.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1WhoamiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BillingBudgetQueryKey() {
  return ['v1', '/v1/billing/budget'] as const
}

export function getV1BillingBudgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.budget.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.budget.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.billing.budget.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingBudgetQueryKey>
  >({
    queryKey: getV1BillingBudgetQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing.budget.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BillingBudget<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.budget.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.budget.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingBudgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.budget.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BillingBudgetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BillingBudget<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.budget.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.budget.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingBudgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.budget.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BillingBudgetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BillingSubscriptionQueryKey() {
  return ['v1', '/v1/billing/subscription'] as const
}

export function getV1BillingSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscription.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.billing.subscription.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingSubscriptionQueryKey>
  >({
    queryKey: getV1BillingSubscriptionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing.subscription.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BillingSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BillingSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BillingSubscription<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscription.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.subscription.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BillingSubscriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminUsageQueryMutationKey() {
  return ['v1', '/v1/admin/usage/query', 'POST'] as const
}

export function getPostV1AdminUsageQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.admin.usage.query.post>[0]
      options?: Parameters<typeof client.v1.admin.usage.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUsageQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.usage.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUsageQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.admin.usage.query.post>[0]
          options?: Parameters<typeof client.v1.admin.usage.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUsageQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminSpendingLimitsQueryKey(
  options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits', keyArgs] as const
}

export function getV1AdminSpendingLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendingLimitsQueryKey>
  >({
    queryKey: getV1AdminSpendingLimitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spending-limits'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendingLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminSpendingLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendingLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminSpendingLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminSpendingLimitsMutationKey() {
  return ['v1', '/v1/admin/spending-limits', 'POST'] as const
}

export function getPostV1AdminSpendingLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminSpendingLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['spending-limits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminSpendingLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[0]
          options?: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminSpendingLimitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminSpendingLimitsAppliedQueryKey(
  options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/applied', keyArgs] as const
}

export function getV1AdminSpendingLimitsAppliedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendingLimitsAppliedQueryKey>
  >({
    queryKey: getV1AdminSpendingLimitsAppliedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spending-limits'].applied.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendingLimitsApplied<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsAppliedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminSpendingLimitsAppliedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendingLimitsApplied<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsAppliedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminSpendingLimitsAppliedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminSpendingLimitsLimitIdQueryKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
) {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', params] as const
}

export function getV1AdminSpendingLimitsLimitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendingLimitsLimitIdQueryKey>
  >({
    queryKey: getV1AdminSpendingLimitsLimitIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spending-limits'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendingLimitsLimitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendingLimitsLimitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AdminSpendingLimitsLimitIdMutationKey() {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', 'DELETE'] as const
}

export function getDeleteV1AdminSpendingLimitsLimitIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['spending-limits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminSpendingLimitsLimitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['spending-limits'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminSpendingLimitsLimitIdMutationOptions<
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

export function getPatchV1AdminSpendingLimitsLimitIdMutationKey() {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', 'PATCH'] as const
}

export function getPatchV1AdminSpendingLimitsLimitIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['spending-limits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminSpendingLimitsLimitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['spending-limits'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminSpendingLimitsLimitIdMutationOptions<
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

export function getV1AdminSpendingLimitsLimitIdApiKeysQueryKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/{limit_id}/api-keys', params, keyArgs] as const
}

export function getV1AdminSpendingLimitsLimitIdApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendingLimitsLimitIdApiKeysQueryKey>
  >({
    queryKey: getV1AdminSpendingLimitsLimitIdApiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spending-limits'](params)['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendingLimitsLimitIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdApiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendingLimitsLimitIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdApiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminSpendingLimitsLimitIdUsersQueryKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/{limit_id}/users', params, keyArgs] as const
}

export function getV1AdminSpendingLimitsLimitIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendingLimitsLimitIdUsersQueryKey>
  >({
    queryKey: getV1AdminSpendingLimitsLimitIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spending-limits'](params).users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendingLimitsLimitIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendingLimitsLimitIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendingLimitsLimitIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminSpendingLimitsLimitIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminUsersQueryKey(options?: Parameters<typeof client.v1.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/users', keyArgs] as const
}

export function getV1AdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUsersQueryKey>
  >({
    queryKey: getV1AdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminUsersMutationKey() {
  return ['v1', '/v1/admin/users', 'POST'] as const
}

export function getPostV1AdminUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.admin.users.post>[0]
      options?: Parameters<typeof client.v1.admin.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.admin.users.post>[0]
          options?: Parameters<typeof client.v1.admin.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminUsersInviteQueryKey() {
  return ['v1', '/v1/admin/users-invite'] as const
}

export function getV1AdminUsersInviteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['users-invite']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUsersInviteQueryKey>
  >({
    queryKey: getV1AdminUsersInviteQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['users-invite'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUsersInvite<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['users-invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminUsersInviteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminUsersInvite<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersInviteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['users-invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminUsersInviteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminUsersInviteMutationKey() {
  return ['v1', '/v1/admin/users-invite', 'POST'] as const
}

export function getPostV1AdminUsersInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['users-invite']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['users-invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['users-invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.admin)['users-invite']['post']>[0]
          options?: Parameters<(typeof client.v1.admin)['users-invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUsersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AdminUsersInviteInviteUuidMutationKey() {
  return ['v1', '/v1/admin/users-invite/{invite_uuid}', 'DELETE'] as const
}

export function getDeleteV1AdminUsersInviteInviteUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['users-invite']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminUsersInviteInviteUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['users-invite'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminUsersInviteInviteUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['users-invite']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminUsersInviteInviteUuidMutationOptions<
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

export function getV1AdminUsersUserIdQueryKey(params: Parameters<typeof client.v1.admin.users>[0]) {
  return ['v1', '/v1/admin/users/{user_id}', params] as const
}

export function getV1AdminUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUsersUserIdQueryKey>
  >({
    queryKey: getV1AdminUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminUsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AdminUsersUserIdMutationKey() {
  return ['v1', '/v1/admin/users/{user_id}', 'DELETE'] as const
}

export function getDeleteV1AdminUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AdminUsersUserIdMutationKey() {
  return ['v1', '/v1/admin/users/{user_id}', 'PATCH'] as const
}

export function getPatchV1AdminUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminUsersUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AdminUsersUserIdDeactivateMutationKey() {
  return ['v1', '/v1/admin/users/{user_id}/deactivate', 'POST'] as const
}

export function getPostV1AdminUsersUserIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUsersUserIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.users(params).deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUsersUserIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUsersUserIdDeactivateMutationOptions<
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

export function getPostV1AdminUsersUserIdReactivateMutationKey() {
  return ['v1', '/v1/admin/users/{user_id}/reactivate', 'POST'] as const
}

export function getPostV1AdminUsersUserIdReactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUsersUserIdReactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.users(params).reactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUsersUserIdReactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUsersUserIdReactivateMutationOptions<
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

export function getV1AdminUsersUserIdWorkspacesQueryKey(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/users/{user_id}/workspaces', params, keyArgs] as const
}

export function getV1AdminUsersUserIdWorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUsersUserIdWorkspacesQueryKey>
  >({
    queryKey: getV1AdminUsersUserIdWorkspacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin
        .users(params)
        .workspaces.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUsersUserIdWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersUserIdWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminUsersUserIdWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminUsersUserIdWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsersUserIdWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminUsersUserIdWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminRolesQueryKey() {
  return ['v1', '/v1/admin/roles'] as const
}

export function getV1AdminRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.admin.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminRolesQueryKey>
  >({
    queryKey: getV1AdminRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminRoles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminRoles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AdminWorkspacesQueryKey(
  options?: Parameters<typeof client.v1.admin.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/workspaces', keyArgs] as const
}

export function getV1AdminWorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.admin.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminWorkspacesQueryKey>
  >({
    queryKey: getV1AdminWorkspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminWorkspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminWorkspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminWorkspacesMutationKey() {
  return ['v1', '/v1/admin/workspaces', 'POST'] as const
}

export function getPostV1AdminWorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.admin.workspaces.post>[0]
      options?: Parameters<typeof client.v1.admin.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.admin.workspaces.post>[0]
          options?: Parameters<typeof client.v1.admin.workspaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminWorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AdminWorkspacesWorkspaceUuidMutationKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}', 'DELETE'] as const
}

export function getDeleteV1AdminWorkspacesWorkspaceUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminWorkspacesWorkspaceUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.workspaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminWorkspacesWorkspaceUuidMutationOptions<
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

export function getPatchV1AdminWorkspacesWorkspaceUuidMutationKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}', 'PATCH'] as const
}

export function getPatchV1AdminWorkspacesWorkspaceUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminWorkspacesWorkspaceUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.workspaces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminWorkspacesWorkspaceUuidMutationOptions<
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

export function getV1AdminWorkspacesWorkspaceUuidUsersQueryKey(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/users', params, keyArgs] as const
}

export function getV1AdminWorkspacesWorkspaceUuidUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminWorkspacesWorkspaceUuidUsersQueryKey>
  >({
    queryKey: getV1AdminWorkspacesWorkspaceUuidUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin
        .workspaces(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminWorkspacesWorkspaceUuidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminWorkspacesWorkspaceUuidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminWorkspacesWorkspaceUuidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminWorkspacesWorkspaceUuidUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminWorkspacesWorkspaceUuidUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminWorkspacesWorkspaceUuidUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1AdminWorkspacesWorkspaceUuidUsersMutationKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/users', 'PATCH'] as const
}

export function getPatchV1AdminWorkspacesWorkspaceUuidUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminWorkspacesWorkspaceUuidUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.workspaces(params).users.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminWorkspacesWorkspaceUuidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminWorkspacesWorkspaceUuidUsersMutationOptions<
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

export function getPostV1AdminWorkspacesWorkspaceUuidAddUsersMutationKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/add-users', 'POST'] as const
}

export function getPostV1AdminWorkspacesWorkspaceUuidAddUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminWorkspacesWorkspaceUuidAddUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin
        .workspaces(params)
        ['add-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminWorkspacesWorkspaceUuidAddUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']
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
  const mutationDefaults = getPostV1AdminWorkspacesWorkspaceUuidAddUsersMutationOptions<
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

export function getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersMutationKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/remove-users', 'DELETE'] as const
}

export function getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin
        .workspaces(params)
        ['remove-users'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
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
  const mutationDefaults = getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersMutationOptions<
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

export function getV1AdminRateLimitQueryKey() {
  return ['v1', '/v1/admin/rate-limit'] as const
}

export function getV1AdminRateLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['rate-limit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminRateLimitQueryKey>
  >({
    queryKey: getV1AdminRateLimitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['rate-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminRateLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminRateLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['rate-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminRateLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminRateLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminRateLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['rate-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminRateLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AdminSpendLimitQueryKey() {
  return ['v1', '/v1/admin/spend-limit'] as const
}

export function getV1AdminSpendLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['spend-limit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminSpendLimitQueryKey>
  >({
    queryKey: getV1AdminSpendLimitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['spend-limit'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminSpendLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['spend-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminSpendLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminSpendLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminSpendLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['spend-limit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminSpendLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminSpendLimitMutationKey() {
  return ['v1', '/v1/admin/spend-limit', 'POST'] as const
}

export function getPostV1AdminSpendLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminSpendLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['spend-limit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminSpendLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[0]
          options?: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminSpendLimitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminUsageQueryKey(options?: Parameters<typeof client.v1.admin.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/usage', keyArgs] as const
}

export function getV1AdminUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.admin.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUsageQueryKey>
  >({
    queryKey: getV1AdminUsageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUsage<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminUsage<
  TData = Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUsageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.admin.usage.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminUsageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AdminAuditLogsQueryKey(
  options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/audit-logs', keyArgs] as const
}

export function getV1AdminAuditLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAuditLogsQueryKey>
  >({
    queryKey: getV1AdminAuditLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['audit-logs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAuditLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminAuditLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminAuditLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAuditLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminAuditLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AdminUserGroupsQueryKey(
  options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups', keyArgs] as const
}

export function getV1AdminUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUserGroupsQueryKey>
  >({
    queryKey: getV1AdminUserGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminUserGroupsMutationKey() {
  return ['v1', '/v1/admin/user-groups', 'POST'] as const
}

export function getPostV1AdminUserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['user-groups']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['user-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.admin)['user-groups']['post']>[0]
          options?: Parameters<(typeof client.v1.admin)['user-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminUserGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AdminUserGroupsProvisionWorkspaceMutationKey() {
  return ['v1', '/v1/admin/user-groups/provision-workspace', 'POST'] as const
}

export function getPostV1AdminUserGroupsProvisionWorkspaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>[0]
      options?: Parameters<
        (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUserGroupsProvisionWorkspaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups']['provision-workspace'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUserGroupsProvisionWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>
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
            ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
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
  const mutationDefaults = getPostV1AdminUserGroupsProvisionWorkspaceMutationOptions<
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

export function getV1AdminUserGroupsGroupUuidQueryKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
) {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', params] as const
}

export function getV1AdminUserGroupsGroupUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUserGroupsGroupUuidQueryKey>
  >({
    queryKey: getV1AdminUserGroupsGroupUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUserGroupsGroupUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminUserGroupsGroupUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminUserGroupsGroupUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminUserGroupsGroupUuidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AdminUserGroupsGroupUuidMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', 'DELETE'] as const
}

export function getDeleteV1AdminUserGroupsGroupUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminUserGroupsGroupUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminUserGroupsGroupUuidMutationOptions<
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

export function getPatchV1AdminUserGroupsGroupUuidMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', 'PATCH'] as const
}

export function getPatchV1AdminUserGroupsGroupUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminUserGroupsGroupUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminUserGroupsGroupUuidMutationOptions<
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

export function getV1AdminUserGroupsGroupUuidMembersQueryKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', params, keyArgs] as const
}

export function getV1AdminUserGroupsGroupUuidMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUserGroupsGroupUuidMembersQueryKey>
  >({
    queryKey: getV1AdminUserGroupsGroupUuidMembersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUserGroupsGroupUuidMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminUserGroupsGroupUuidMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminUserGroupsGroupUuidMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminUserGroupsGroupUuidMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AdminUserGroupsGroupUuidMembersMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', 'POST'] as const
}

export function getPostV1AdminUserGroupsGroupUuidMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUserGroupsGroupUuidMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).members.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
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
  const mutationDefaults = getPostV1AdminUserGroupsGroupUuidMembersMutationOptions<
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

export function getDeleteV1AdminUserGroupsGroupUuidMembersMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', 'DELETE'] as const
}

export function getDeleteV1AdminUserGroupsGroupUuidMembersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminUserGroupsGroupUuidMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).members.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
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
  const mutationDefaults = getDeleteV1AdminUserGroupsGroupUuidMembersMutationOptions<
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

export function getV1AdminUserGroupsGroupUuidWorkspacesQueryKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces', params, keyArgs] as const
}

export function getV1AdminUserGroupsGroupUuidWorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminUserGroupsGroupUuidWorkspacesQueryKey>
  >({
    queryKey: getV1AdminUserGroupsGroupUuidWorkspacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminUserGroupsGroupUuidWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminUserGroupsGroupUuidWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminUserGroupsGroupUuidWorkspaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminUserGroupsGroupUuidWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminUserGroupsGroupUuidWorkspacesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AdminUserGroupsGroupUuidWorkspacesMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces', 'POST'] as const
}

export function getPostV1AdminUserGroupsGroupUuidWorkspacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminUserGroupsGroupUuidWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params).workspaces.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminUserGroupsGroupUuidWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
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
  const mutationDefaults = getPostV1AdminUserGroupsGroupUuidWorkspacesMutationOptions<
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

export function getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}', 'DELETE'] as const
}

export function getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params)
        .workspaces(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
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
    getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationOptions<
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

export function getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}', 'PATCH'] as const
}

export function getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params)
        .workspaces(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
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
  const mutationDefaults = getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidMutationOptions<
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

export function getPatchV1AdminUserGroupsGroupUuidOrganizationRoleMutationKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/organization-role', 'PATCH'] as const
}

export function getPatchV1AdminUserGroupsGroupUuidOrganizationRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['user-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminUserGroupsGroupUuidOrganizationRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['user-groups'](params)[
        'organization-role'
      ].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminUserGroupsGroupUuidOrganizationRole<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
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
  const mutationDefaults = getPatchV1AdminUserGroupsGroupUuidOrganizationRoleMutationOptions<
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

export function getV1AdminApiKeysQueryKey(
  options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/api-keys', keyArgs] as const
}

export function getV1AdminApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminApiKeysQueryKey>
  >({
    queryKey: getV1AdminApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AdminApiKeysMutationKey() {
  return ['v1', '/v1/admin/api-keys', 'POST'] as const
}

export function getPostV1AdminApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.admin)['api-keys']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminApiKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.admin)['api-keys']['post']>[0]
          options?: Parameters<(typeof client.v1.admin)['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AdminApiKeysKeyIdMutationKey() {
  return ['v1', '/v1/admin/api-keys/{key_id}', 'DELETE'] as const
}

export function getDeleteV1AdminApiKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.admin)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminApiKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminApiKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.admin)['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminApiKeysKeyIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AdminScimSyncMutationKey() {
  return ['v1', '/v1/admin/scim/sync', 'POST'] as const
}

export function getPostV1AdminScimSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.admin.scim.sync.post>[0]
      options?: Parameters<typeof client.v1.admin.scim.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminScimSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin.scim.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminScimSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.admin.scim.sync.post>[0]
          options?: Parameters<typeof client.v1.admin.scim.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminScimSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminScimSyncRunIdQueryKey(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
) {
  return ['v1', '/v1/admin/scim/sync/{run_id}', params] as const
}

export function getV1AdminScimSyncRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.scim.sync>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminScimSyncRunIdQueryKey>
  >({
    queryKey: getV1AdminScimSyncRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.scim
        .sync(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminScimSyncRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminScimSyncRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.scim.sync>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminScimSyncRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminScimSyncRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminScimSyncRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin.scim.sync>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminScimSyncRunIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_user_stats', keyArgs] as const
}

export function getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryKey>
  >({
    queryKey: getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.analytics.vibe.work.usage.by_user_stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAnalyticsVibeWorkUsageByUserStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminAnalyticsVibeWorkUsageByUserStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByUserStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_agent_stats', keyArgs] as const
}

export function getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryKey>
  >({
    queryKey: getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAnalyticsVibeWorkUsageByAgentStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminAnalyticsVibeWorkUsageByAgentStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByAgentStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_time_stats', keyArgs] as const
}

export function getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryKey>
  >({
    queryKey: getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.analytics.vibe.work.usage.by_time_stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAnalyticsVibeWorkUsageByTimeStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminAnalyticsVibeWorkUsageByTimeStats<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminAnalyticsVibeWorkUsageByTimeStatsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/code/usage/by_workspace', keyArgs] as const
}

export function getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryKey>
  >({
    queryKey: getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.analytics.vibe.code.usage.by_workspace.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAnalyticsVibeCodeUsageByWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminAnalyticsVibeCodeUsageByWorkspace<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminAnalyticsVibeCodeUsageByWorkspaceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/code/usage/by_organization', keyArgs] as const
}

export function getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryKey>
  >({
    queryKey: getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.admin.analytics.vibe.code.usage.by_organization.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminAnalyticsVibeCodeUsageByOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminAnalyticsVibeCodeUsageByOrganization<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AdminAnalyticsVibeCodeUsageByOrganizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
