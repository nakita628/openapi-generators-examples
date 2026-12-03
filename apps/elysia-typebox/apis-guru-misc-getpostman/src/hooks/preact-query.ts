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

export function getApisKey() {
  return ['apis'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getImportKey() {
  return ['import'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMocksKey() {
  return ['mocks'] as const
}

export function getMonitorsKey() {
  return ['monitors'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWorkspacesKey() {
  return ['workspaces'] as const
}

export function getApisQueryKey(options?: Parameters<typeof client.apis.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis', keyArgs] as const
}

export function getApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisQueryKey>
  >({
    queryKey: getApisQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApis<
  TData = Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApisMutationKey() {
  return ['apis', '/apis', 'POST'] as const
}

export function getPostApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apis.post>[0]
      options?: Parameters<typeof client.apis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApis<
  TError = Exclude<Awaited<ReturnType<typeof client.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.apis.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.apis.post>[0]
          options?: Parameters<typeof client.apis.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdQueryKey(params: Parameters<typeof client.apis>[0]) {
  return ['apis', '/apis/{apiId}', params] as const
}

export function getApisApiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apis>[0],
  options?: Parameters<ReturnType<typeof client.apis>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdQueryKey>
  >({
    queryKey: getApisApiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisApiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisApiIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApisApiIdMutationKey() {
  return ['apis', '/apis/{apiId}', 'PUT'] as const
}

export function getPutApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis>['put']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis>['put']>[0]
          options?: Parameters<ReturnType<typeof client.apis>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApisApiIdMutationKey() {
  return ['apis', '/apis/{apiId}', 'DELETE'] as const
}

export function getDeleteApisApiIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.apis>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.apis>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisApiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsQueryKey(params: Parameters<typeof client.apis>[0]) {
  return ['apis', '/apis/{apiId}/versions', params] as const
}

export function getApisApiIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  options?: Parameters<ReturnType<typeof client.apis>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsQueryKey>
  >({
    queryKey: getApisApiIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisApiIdVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisApiIdVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApisApiIdVersionsMutationKey() {
  return ['apis', '/apis/{apiId}/versions', 'POST'] as const
}

export function getPostApisApiIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apis>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.apis>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApisApiIdVersionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiIdVersionsApiVersionIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}', 'PUT'] as const
}

export function getPutApisApiIdVersionsApiVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(params).versions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApisApiIdVersionsApiVersionIdMutationOptions<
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

export function getDeleteApisApiIdVersionsApiVersionIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}', 'DELETE'] as const
}

export function getDeleteApisApiIdVersionsApiVersionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiIdVersionsApiVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiIdVersionsApiVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApisApiIdVersionsApiVersionIdMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdContracttestQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/contracttest', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdContracttestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdContracttestQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdContracttestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .contracttest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdContracttest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdContracttestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdContracttestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdContracttest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdContracttestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['contracttest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdContracttestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdDocumentationQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/documentation', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdDocumentationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdDocumentationQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdDocumentationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .documentation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdDocumentation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdDocumentationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdDocumentationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdDocumentation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdDocumentationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['documentation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdDocumentationQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdEnvironmentQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/environment', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdEnvironmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdEnvironmentQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdEnvironmentQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .environment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdEnvironment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdEnvironmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdEnvironment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['environment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdEnvironmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/integrationtest', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdIntegrationtestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .integrationtest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdIntegrationtest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdIntegrationtestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdIntegrationtest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdIntegrationtestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['integrationtest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdIntegrationtestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdMonitorQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/monitor', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdMonitorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdMonitorQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdMonitorQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .monitor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdMonitor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdMonitorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdMonitorQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdMonitor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdMonitorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['monitor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdMonitorQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiIdVersionsApiVersionIdRelationsQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/relations', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdRelationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdRelationsQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdRelationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .relations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdRelationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdRelations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdRelationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdRelationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisApiIdVersionsApiVersionIdRelationsMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/relations', 'POST'] as const
}

export function getPostApisApiIdVersionsApiVersionIdRelationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdRelationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .relations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdRelations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis>['versions']>['relations']['post']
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
  const mutationDefaults = getPostApisApiIdVersionsApiVersionIdRelationsMutationOptions<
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

export function getPostApisApiIdVersionsApiVersionIdSchemasMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/schemas', 'POST'] as const
}

export function getPostApisApiIdVersionsApiVersionIdSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .schemas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']['post']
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
  const mutationDefaults = getPostApisApiIdVersionsApiVersionIdSchemasMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
) {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .schemas(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdSchemasSchemaId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryOptions<TData, TError>(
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

export function useSuspenseApisApiIdVersionsApiVersionIdSchemasSchemaId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdSchemasSchemaIdQueryOptions<TData, TError>(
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

export function getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationKey() {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}', 'PUT'] as const
}

export function getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .schemas(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionIdSchemasSchemaId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>['put']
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
  const mutationDefaults = getPutApisApiIdVersionsApiVersionIdSchemasSchemaIdMutationOptions<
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

export function getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationKey() {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/schemas/{schemaId}/collections',
    'POST',
  ] as const
}

export function getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
          >['collections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .schemas(params3)
        .collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
        >['collections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
              >['collections']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
            >['collections']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis>['versions']>['schemas']
            >['collections']['post']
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
    getPostApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsMutationOptions<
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

export function getApisApiIdVersionsApiVersionIdTestsuiteQueryKey(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
) {
  return ['apis', '/apis/{apiId}/versions/{apiVersionId}/testsuite', params, params2] as const
}

export function getApisApiIdVersionsApiVersionIdTestsuiteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiIdVersionsApiVersionIdTestsuiteQueryKey>
  >({
    queryKey: getApisApiIdVersionsApiVersionIdTestsuiteQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)
        .testsuite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiIdVersionsApiVersionIdTestsuite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdTestsuiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiIdVersionsApiVersionIdTestsuiteQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiIdVersionsApiVersionIdTestsuite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiIdVersionsApiVersionIdTestsuiteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis>['versions']>['testsuite']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiIdVersionsApiVersionIdTestsuiteQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationKey() {
  return [
    'apis',
    '/apis/{apiId}/versions/{apiVersionId}/{entityType}/{entityId}/syncWithSchema',
    'PUT',
  ] as const
}

export function getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
          >['syncWithSchema']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apis(params)
        .versions(params2)(params3)(params4)
        .syncWithSchema.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
        >['syncWithSchema']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis>[0],
  params2: Parameters<ReturnType<typeof client.apis>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apis>['versions']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
              >['syncWithSchema']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
            >['syncWithSchema']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.apis>['versions']>>
            >['syncWithSchema']['put']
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
    getPutApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaMutationOptions<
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

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.post>[0]
          options?: Parameters<typeof client.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCollectionsForkCollectionUidMutationKey() {
  return ['collections', '/collections/fork/{collection_uid}', 'POST'] as const
}

export function getPostCollectionsForkCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections.fork>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections.fork>['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections.fork>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsForkCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.fork(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsForkCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections.fork>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections.fork>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections.fork>['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections.fork>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsForkCollectionUidMutationOptions<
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

export function getPostCollectionsMergeMutationKey() {
  return ['collections', '/collections/merge', 'POST'] as const
}

export function getPostCollectionsMergeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.merge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.merge.post>[0]
      options?: Parameters<typeof client.collections.merge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsMerge<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.merge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.merge.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.merge.post>[0]
          options?: Parameters<typeof client.collections.merge.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMergeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionUidQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_uid}', params] as const
}

export function getCollectionsCollectionUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionUidQueryKey>
  >({
    queryKey: getCollectionsCollectionUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCollectionsCollectionUidMutationKey() {
  return ['collections', '/collections/{collection_uid}', 'PUT'] as const
}

export function getPutCollectionsCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCollectionsCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCollectionsCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCollectionsCollectionUidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCollectionsCollectionUidMutationKey() {
  return ['collections', '/collections/{collection_uid}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionUidMutationOptions<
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

export function getEnvironmentsQueryKey() {
  return ['environments', '/environments'] as const
}

export function getEnvironmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsQueryKey>
  >({
    queryKey: getEnvironmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEnvironmentsMutationKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function getPostEnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.environments.post>[0]
          options?: Parameters<typeof client.environments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsEnvironmentUidQueryKey(
  params: Parameters<typeof client.environments>[0],
) {
  return ['environments', '/environments/{environment_uid}', params] as const
}

export function getEnvironmentsEnvironmentUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsEnvironmentUidQueryKey>
  >({
    queryKey: getEnvironmentsEnvironmentUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentsEnvironmentUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEnvironmentsEnvironmentUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEnvironmentsEnvironmentUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsEnvironmentUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEnvironmentsEnvironmentUidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEnvironmentsEnvironmentUidMutationKey() {
  return ['environments', '/environments/{environment_uid}', 'PUT'] as const
}

export function getPutEnvironmentsEnvironmentUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvironmentsEnvironmentUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnvironmentsEnvironmentUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEnvironmentsEnvironmentUidMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEnvironmentsEnvironmentUidMutationKey() {
  return ['environments', '/environments/{environment_uid}', 'DELETE'] as const
}

export function getDeleteEnvironmentsEnvironmentUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsEnvironmentUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsEnvironmentUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEnvironmentsEnvironmentUidMutationOptions<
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

export function getPostImportExportedMutationKey() {
  return ['import', '/import/exported', 'POST'] as const
}

export function getPostImportExportedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.exported.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.exported.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.exported.post>[0]
      options?: Parameters<typeof client.import.exported.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportExportedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.exported.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportExported<
  TError = Exclude<Awaited<ReturnType<typeof client.import.exported.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.import.exported.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.import.exported.post>[0]
          options?: Parameters<typeof client.import.exported.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportExportedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostImportOpenapiMutationKey() {
  return ['import', '/import/openapi', 'POST'] as const
}

export function getPostImportOpenapiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.import.openapi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.import.openapi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.import.openapi.post>[0]
      options?: Parameters<typeof client.import.openapi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportOpenapiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.import.openapi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportOpenapi<
  TError = Exclude<Awaited<ReturnType<typeof client.import.openapi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.import.openapi.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.import.openapi.post>[0]
          options?: Parameters<typeof client.import.openapi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportOpenapiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMocksQueryKey() {
  return ['mocks', '/mocks'] as const
}

export function getMocksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.get>>['error'], null>,
>(options?: Parameters<typeof client.mocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMocksQueryKey>
  >({
    queryKey: getMocksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mocks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMocks<
  TData = Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMocks<
  TData = Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.mocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMocksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMocksMutationKey() {
  return ['mocks', '/mocks', 'POST'] as const
}

export function getPostMocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mocks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mocks.post>[0]
      options?: Parameters<typeof client.mocks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMocks<
  TError = Exclude<Awaited<ReturnType<typeof client.mocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mocks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mocks.post>[0]
          options?: Parameters<typeof client.mocks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMocksMockUidQueryKey(params: Parameters<typeof client.mocks>[0]) {
  return ['mocks', '/mocks/{mock_uid}', params] as const
}

export function getMocksMockUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: Parameters<ReturnType<typeof client.mocks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMocksMockUidQueryKey>
  >({
    queryKey: getMocksMockUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMocksMockUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMocksMockUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMocksMockUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMocksMockUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMocksMockUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMocksMockUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMocksMockUidMutationKey() {
  return ['mocks', '/mocks/{mock_uid}', 'PUT'] as const
}

export function getPutMocksMockUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mocks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mocks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMocksMockUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMocksMockUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mocks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.mocks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMocksMockUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMocksMockUidMutationKey() {
  return ['mocks', '/mocks/{mock_uid}', 'DELETE'] as const
}

export function getDeleteMocksMockUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMocksMockUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMocksMockUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.mocks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.mocks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMocksMockUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMocksMockUidPublishMutationKey() {
  return ['mocks', '/mocks/{mock_uid}/publish', 'POST'] as const
}

export function getPostMocksMockUidPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMocksMockUidPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMocksMockUidPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.mocks>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMocksMockUidPublishMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMocksMockUidUnpublishMutationKey() {
  return ['mocks', '/mocks/{mock_uid}/unpublish', 'DELETE'] as const
}

export function getDeleteMocksMockUidUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMocksMockUidUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mocks(params).unpublish.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMocksMockUidUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mocks>['unpublish']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.mocks>['unpublish']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMocksMockUidUnpublishMutationOptions<TError, TOnMutateResult>(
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

export function getMonitorsQueryKey() {
  return ['monitors', '/monitors'] as const
}

export function getMonitorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(options?: Parameters<typeof client.monitors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMonitorsQueryKey>
  >({
    queryKey: getMonitorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.monitors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMonitors<
  TData = Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMonitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMonitors<
  TData = Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMonitorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.monitors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMonitorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMonitorsMutationKey() {
  return ['monitors', '/monitors', 'POST'] as const
}

export function getPostMonitorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.monitors.post>[0]
      options?: Parameters<typeof client.monitors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.monitors.post>[0]
          options?: Parameters<typeof client.monitors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMonitorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMonitorsMonitorUidQueryKey(params: Parameters<typeof client.monitors>[0]) {
  return ['monitors', '/monitors/{monitor_uid}', params] as const
}

export function getMonitorsMonitorUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: Parameters<ReturnType<typeof client.monitors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMonitorsMonitorUidQueryKey>
  >({
    queryKey: getMonitorsMonitorUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .monitors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMonitorsMonitorUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMonitorsMonitorUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMonitorsMonitorUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMonitorsMonitorUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMonitorsMonitorUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMonitorsMonitorUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMonitorsMonitorUidMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}', 'PUT'] as const
}

export function getPutMonitorsMonitorUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.monitors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.monitors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMonitorsMonitorUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMonitorsMonitorUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.monitors>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.monitors>['put']>[0]
          options?: Parameters<ReturnType<typeof client.monitors>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMonitorsMonitorUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMonitorsMonitorUidMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}', 'DELETE'] as const
}

export function getDeleteMonitorsMonitorUidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.monitors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMonitorsMonitorUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMonitorsMonitorUid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMonitorsMonitorUidMutationOptions<TError, TOnMutateResult>(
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

export function getPostMonitorsMonitorUidRunMutationKey() {
  return ['monitors', '/monitors/{monitor_uid}/run', 'POST'] as const
}

export function getPostMonitorsMonitorUidRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.monitors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMonitorsMonitorUidRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.monitors(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMonitorsMonitorUidRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.monitors>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[0]
          options?: Parameters<ReturnType<typeof client.monitors>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMonitorsMonitorUidRunMutationOptions<TError, TOnMutateResult>(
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

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesQueryKey() {
  return ['workspaces', '/workspaces'] as const
}

export function getWorkspacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesQueryKey>
  >({
    queryKey: getWorkspacesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkspaces<
  TData = Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWorkspacesMutationKey() {
  return ['workspaces', '/workspaces', 'POST'] as const
}

export function getPostWorkspacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workspaces.post>[0]
      options?: Parameters<typeof client.workspaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkspacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.workspaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workspaces.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workspaces.post>[0]
          options?: Parameters<typeof client.workspaces.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkspacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkspacesWorkspaceIdQueryKey(params: Parameters<typeof client.workspaces>[0]) {
  return ['workspaces', '/workspaces/{workspace_id}', params] as const
}

export function getWorkspacesWorkspaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
  >({
    queryKey: getWorkspacesWorkspaceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workspaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkspacesWorkspaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkspacesWorkspaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workspaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkspacesWorkspaceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspace_id}', 'PUT'] as const
}

export function getPutWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWorkspacesWorkspaceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workspaces>['put']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWorkspacesWorkspaceIdMutationKey() {
  return ['workspaces', '/workspaces/{workspace_id}', 'DELETE'] as const
}

export function getDeleteWorkspacesWorkspaceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workspaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkspacesWorkspaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workspaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workspaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workspaces>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workspaces>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.workspaces>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWorkspacesWorkspaceIdMutationOptions<TError, TOnMutateResult>(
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
