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

export function getCatalogsKey() {
  return ['catalogs'] as const
}

export function getPrincipalRolesKey() {
  return ['principal-roles'] as const
}

export function getPrincipalsKey() {
  return ['principals'] as const
}

export function getCatalogsQueryKey() {
  return ['catalogs', '/catalogs'] as const
}

export function getCatalogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(options?: Parameters<typeof client.catalogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsQueryKey>
  >({
    queryKey: getCatalogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogs<
  TData = Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCatalogsMutationKey() {
  return ['catalogs', '/catalogs', 'POST'] as const
}

export function getPostCatalogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.catalogs.post>[0]
      options?: Parameters<typeof client.catalogs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogs<
  TError = Exclude<Awaited<ReturnType<typeof client.catalogs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.catalogs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.catalogs.post>[0]
          options?: Parameters<typeof client.catalogs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogsCatalogNameQueryKey(params: Parameters<typeof client.catalogs>[0]) {
  return ['catalogs', '/catalogs/{catalogName}', params] as const
}

export function getCatalogsCatalogNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogNameQueryKey>
  >({
    queryKey: getCatalogsCatalogNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCatalogsCatalogNameMutationKey() {
  return ['catalogs', '/catalogs/{catalogName}', 'PUT'] as const
}

export function getPutCatalogsCatalogNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCatalogsCatalogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCatalogsCatalogName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCatalogsCatalogNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCatalogsCatalogNameMutationKey() {
  return ['catalogs', '/catalogs/{catalogName}', 'DELETE'] as const
}

export function getDeleteCatalogsCatalogNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsCatalogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsCatalogName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.catalogs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCatalogsCatalogNameMutationOptions<TError, TOnMutateResult>(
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

export function getPrincipalsQueryKey() {
  return ['principals', '/principals'] as const
}

export function getPrincipalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.principals.get>>['error'], null>,
>(options?: Parameters<typeof client.principals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalsQueryKey>
  >({
    queryKey: getPrincipalsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.principals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipals<
  TData = Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.principals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.principals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrincipalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrincipals<
  TData = Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.principals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.principals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.principals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrincipalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPrincipalsMutationKey() {
  return ['principals', '/principals', 'POST'] as const
}

export function getPostPrincipalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.principals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.principals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.principals.post>[0]
      options?: Parameters<typeof client.principals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrincipalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrincipals<
  TError = Exclude<Awaited<ReturnType<typeof client.principals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.principals.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.principals.post>[0]
          options?: Parameters<typeof client.principals.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrincipalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrincipalsPrincipalNameQueryKey(
  params: Parameters<typeof client.principals>[0],
) {
  return ['principals', '/principals/{principalName}', params] as const
}

export function getPrincipalsPrincipalNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: Parameters<ReturnType<typeof client.principals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalsPrincipalNameQueryKey>
  >({
    queryKey: getPrincipalsPrincipalNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .principals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalsPrincipalName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsPrincipalNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.principals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrincipalsPrincipalNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalsPrincipalName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsPrincipalNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.principals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrincipalsPrincipalNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPrincipalsPrincipalNameMutationKey() {
  return ['principals', '/principals/{principalName}', 'PUT'] as const
}

export function getPutPrincipalsPrincipalNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.principals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.principals>['put']>[0]
      options?: Parameters<ReturnType<typeof client.principals>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrincipalsPrincipalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPrincipalsPrincipalName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.principals>['put']>[0]
          options?: Parameters<ReturnType<typeof client.principals>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrincipalsPrincipalNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeletePrincipalsPrincipalNameMutationKey() {
  return ['principals', '/principals/{principalName}', 'DELETE'] as const
}

export function getDeletePrincipalsPrincipalNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.principals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.principals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.principals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrincipalsPrincipalNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrincipalsPrincipalName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.principals>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.principals>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePrincipalsPrincipalNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostPrincipalsPrincipalNameRotateMutationKey() {
  return ['principals', '/principals/{principalName}/rotate', 'POST'] as const
}

export function getPostPrincipalsPrincipalNameRotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.principals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrincipalsPrincipalNameRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals(params).rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrincipalsPrincipalNameRotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['rotate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.principals>['rotate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrincipalsPrincipalNameRotateMutationOptions<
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

export function getPostPrincipalsPrincipalNameResetMutationKey() {
  return ['principals', '/principals/{principalName}/reset', 'POST'] as const
}

export function getPostPrincipalsPrincipalNameResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.principals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.principals>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.principals>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrincipalsPrincipalNameResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals(params).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrincipalsPrincipalNameReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.principals>['reset']['post']>[0]
          options?: Parameters<ReturnType<typeof client.principals>['reset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrincipalsPrincipalNameResetMutationOptions<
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

export function getPrincipalsPrincipalNamePrincipalRolesQueryKey(
  params: Parameters<typeof client.principals>[0],
) {
  return ['principals', '/principals/{principalName}/principal-roles', params] as const
}

export function getPrincipalsPrincipalNamePrincipalRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalsPrincipalNamePrincipalRolesQueryKey>
  >({
    queryKey: getPrincipalsPrincipalNamePrincipalRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .principals(params)
        ['principal-roles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalsPrincipalNamePrincipalRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsPrincipalNamePrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrincipalsPrincipalNamePrincipalRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalsPrincipalNamePrincipalRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsPrincipalNamePrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrincipalsPrincipalNamePrincipalRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPrincipalsPrincipalNamePrincipalRolesMutationKey() {
  return ['principals', '/principals/{principalName}/principal-roles', 'PUT'] as const
}

export function getPutPrincipalsPrincipalNamePrincipalRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.principals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrincipalsPrincipalNamePrincipalRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.principals(params)['principal-roles'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPrincipalsPrincipalNamePrincipalRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.principals>['principal-roles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[0]
          options?: Parameters<ReturnType<typeof client.principals>['principal-roles']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrincipalsPrincipalNamePrincipalRolesMutationOptions<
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

export function getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameMutationKey() {
  return [
    'principals',
    '/principals/{principalName}/principal-roles/{principalRoleName}',
    'DELETE',
  ] as const
}

export function getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  params2: Parameters<ReturnType<typeof client.principals>['principal-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .principals(params)
        ['principal-roles'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.principals>[0],
  params2: Parameters<ReturnType<typeof client.principals>['principal-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.principals>['principal-roles']>['delete']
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
    getDeletePrincipalsPrincipalNamePrincipalRolesPrincipalRoleNameMutationOptions<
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

export function getPrincipalRolesQueryKey() {
  return ['principal-roles', '/principal-roles'] as const
}

export function getPrincipalRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['principal-roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalRolesQueryKey>
  >({
    queryKey: getPrincipalRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['principal-roles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['principal-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPrincipalRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePrincipalRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['principal-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['principal-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPrincipalRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPrincipalRolesMutationKey() {
  return ['principal-roles', '/principal-roles', 'POST'] as const
}

export function getPostPrincipalRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['principal-roles']['post']>[0]
      options?: Parameters<(typeof client)['principal-roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPrincipalRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['principal-roles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPrincipalRoles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['principal-roles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['principal-roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['principal-roles']['post']>[0]
          options?: Parameters<(typeof client)['principal-roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPrincipalRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPrincipalRolesPrincipalRoleNameQueryKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
) {
  return ['principal-roles', '/principal-roles/{principalRoleName}', params] as const
}

export function getPrincipalRolesPrincipalRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: Parameters<ReturnType<(typeof client)['principal-roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalRolesPrincipalRoleNameQueryKey>
  >({
    queryKey: getPrincipalRolesPrincipalRoleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['principal-roles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalRolesPrincipalRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrincipalRolesPrincipalRoleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalRolesPrincipalRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrincipalRolesPrincipalRoleNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPrincipalRolesPrincipalRoleNameMutationKey() {
  return ['principal-roles', '/principal-roles/{principalRoleName}', 'PUT'] as const
}

export function getPutPrincipalRolesPrincipalRoleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['principal-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrincipalRolesPrincipalRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['principal-roles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['principal-roles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPrincipalRolesPrincipalRoleNameMutationOptions<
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

export function getDeletePrincipalRolesPrincipalRoleNameMutationKey() {
  return ['principal-roles', '/principal-roles/{principalRoleName}', 'DELETE'] as const
}

export function getDeletePrincipalRolesPrincipalRoleNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['principal-roles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePrincipalRolesPrincipalRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['principal-roles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrincipalRolesPrincipalRoleName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['principal-roles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePrincipalRolesPrincipalRoleNameMutationOptions<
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

export function getPrincipalRolesPrincipalRoleNamePrincipalsQueryKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
) {
  return ['principal-roles', '/principal-roles/{principalRoleName}/principals', params] as const
}

export function getPrincipalRolesPrincipalRoleNamePrincipalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: Parameters<ReturnType<(typeof client)['principal-roles']>['principals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalRolesPrincipalRoleNamePrincipalsQueryKey>
  >({
    queryKey: getPrincipalRolesPrincipalRoleNamePrincipalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['principal-roles'](params).principals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalRolesPrincipalRoleNamePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNamePrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['principals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrincipalRolesPrincipalRoleNamePrincipalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalRolesPrincipalRoleNamePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['principal-roles']>['principals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNamePrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['principal-roles']>['principals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrincipalRolesPrincipalRoleNamePrincipalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryKey(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
) {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    params,
    params2,
  ] as const
}

export function getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryKey>
  >({
    queryKey: getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['principal-roles'](params)
        ['catalog-roles'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameMutationKey() {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}',
    'PUT',
  ] as const
}

export function getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['principal-roles'](params)
        ['catalog-roles'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>['put']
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
    getPutPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameMutationOptions<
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

export function getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameMutationKey() {
  return [
    'principal-roles',
    '/principal-roles/{principalRoleName}/catalog-roles/{catalogName}/{catalogRoleName}',
    'DELETE',
  ] as const
}

export function getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['principal-roles'](params)
        ['catalog-roles'](params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['principal-roles']>[0],
  params2: Parameters<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['principal-roles']>['catalog-roles']>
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
    getDeletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameMutationOptions<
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

export function getCatalogsCatalogNameCatalogRolesQueryKey(
  params: Parameters<typeof client.catalogs>[0],
) {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles', params] as const
}

export function getCatalogsCatalogNameCatalogRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogNameCatalogRolesQueryKey>
  >({
    queryKey: getCatalogsCatalogNameCatalogRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogNameCatalogRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogNameCatalogRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCatalogsCatalogNameCatalogRolesMutationKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles', 'POST'] as const
}

export function getPostCatalogsCatalogNameCatalogRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.catalogs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogNameCatalogRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.catalogs(params)['catalog-roles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogNameCatalogRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCatalogsCatalogNameCatalogRolesMutationOptions<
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

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}',
    params,
    params2,
  ] as const
}

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryKey>
  >({
    queryKey: getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}', 'PUT'] as const
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['put']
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
  const mutationDefaults = getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationOptions<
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

export function getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationKey() {
  return ['catalogs', '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}', 'DELETE'] as const
}

export function getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCatalogsCatalogNameCatalogRolesCatalogRoleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['delete']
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
  const mutationDefaults = getDeleteCatalogsCatalogNameCatalogRolesCatalogRoleNameMutationOptions<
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

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/principal-roles',
    params,
    params2,
  ] as const
}

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryKey>
  >({
    queryKey: getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        ['principal-roles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.catalogs>['catalog-roles']
              >['principal-roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.catalogs>['catalog-roles']
              >['principal-roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['principal-roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryKey(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    params,
    params2,
  ] as const
}

export function getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryKey>
  >({
    queryKey: getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .grants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationKey() {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    'PUT',
  ] as const
}

export function getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .grants.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['put']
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
    getPutCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationOptions<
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

export function getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationKey() {
  return [
    'catalogs',
    '/catalogs/{catalogName}/catalog-roles/{catalogRoleName}/grants',
    'POST',
  ] as const
}

export function getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .catalogs(params)
        ['catalog-roles'](params2)
        .grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.catalogs>[0],
  params2: Parameters<ReturnType<typeof client.catalogs>['catalog-roles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.catalogs>['catalog-roles']>['grants']['post']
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
    getPostCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsMutationOptions<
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
