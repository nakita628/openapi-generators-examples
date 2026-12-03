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

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getListOrdersKey() {
  return ['list-orders'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOutpostsKey() {
  return ['outposts'] as const
}

export function getSitesKey() {
  return ['sites'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPostOrdersOrderIdCancelMutationKey() {
  return ['orders', '/orders/{OrderId}/cancel', 'POST'] as const
}

export function getPostOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orders>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orders>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.orders>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orders>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersOrderIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostOrdersMutationKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function getPostOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.orders.post>[0]
          options?: Parameters<typeof client.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOutpostsQueryKey(options?: Parameters<typeof client.outposts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outposts', '/outposts', keyArgs] as const
}

export function getOutpostsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outposts.get>>['error'], null>,
>(options?: Parameters<typeof client.outposts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOutpostsQueryKey>
  >({
    queryKey: getOutpostsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.outposts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOutposts<
  TData = Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outposts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.outposts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOutpostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOutposts<
  TData = Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.outposts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.outposts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.outposts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOutpostsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOutpostsMutationKey() {
  return ['outposts', '/outposts', 'POST'] as const
}

export function getPostOutpostsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.outposts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.outposts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.outposts.post>[0]
      options?: Parameters<typeof client.outposts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOutpostsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.outposts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOutposts<
  TError = Exclude<Awaited<ReturnType<typeof client.outposts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.outposts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.outposts.post>[0]
          options?: Parameters<typeof client.outposts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOutpostsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesQueryKey(options?: Parameters<typeof client.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites', keyArgs] as const
}

export function getSitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesQueryKey>
  >({
    queryKey: getSitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSites<
  TData = Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSitesMutationKey() {
  return ['sites', '/sites', 'POST'] as const
}

export function getPostSitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sites.post>[0]
      options?: Parameters<typeof client.sites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSites<
  TError = Exclude<Awaited<ReturnType<typeof client.sites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sites.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sites.post>[0]
          options?: Parameters<typeof client.sites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOutpostsOutpostIdQueryKey(params: Parameters<typeof client.outposts>[0]) {
  return ['outposts', '/outposts/{OutpostId}', params] as const
}

export function getOutpostsOutpostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: Parameters<ReturnType<typeof client.outposts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutpostsOutpostIdQueryKey>
  >({
    queryKey: getOutpostsOutpostIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .outposts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOutpostsOutpostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOutpostsOutpostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOutpostsOutpostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOutpostsOutpostIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOutpostsOutpostIdMutationKey() {
  return ['outposts', '/outposts/{OutpostId}', 'DELETE'] as const
}

export function getDeleteOutpostsOutpostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.outposts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outposts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.outposts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.outposts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOutpostsOutpostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.outposts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOutpostsOutpostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.outposts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.outposts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOutpostsOutpostIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchOutpostsOutpostIdMutationKey() {
  return ['outposts', '/outposts/{OutpostId}', 'PATCH'] as const
}

export function getPatchOutpostsOutpostIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.outposts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.outposts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outposts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.outposts>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.outposts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOutpostsOutpostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.outposts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOutpostsOutpostId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.outposts>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.outposts>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.outposts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOutpostsOutpostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSitesSiteIdQueryKey(params: Parameters<typeof client.sites>[0]) {
  return ['sites', '/sites/{SiteId}', params] as const
}

export function getSitesSiteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: Parameters<ReturnType<typeof client.sites>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdQueryKey>
  >({
    queryKey: getSitesSiteIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSitesSiteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sites>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSitesSiteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSitesSiteIdMutationKey() {
  return ['sites', '/sites/{SiteId}', 'DELETE'] as const
}

export function getDeleteSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sites>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSitesSiteIdMutationKey() {
  return ['sites', '/sites/{SiteId}', 'PATCH'] as const
}

export function getPatchSitesSiteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSitesSiteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCatalogItemCatalogItemIdQueryKey(
  params: Parameters<typeof client.catalog.item>[0],
) {
  return ['catalog', '/catalog/item/{CatalogItemId}', params] as const
}

export function getCatalogItemCatalogItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.item>[0],
  options?: Parameters<ReturnType<typeof client.catalog.item>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogItemCatalogItemIdQueryKey>
  >({
    queryKey: getCatalogItemCatalogItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog
        .item(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogItemCatalogItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.item>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogItemCatalogItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.item>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCatalogItemCatalogItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCatalogItemCatalogItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.item>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.catalog.item>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogItemCatalogItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.catalog.item>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCatalogItemCatalogItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.connections>[0],
) {
  return ['connections', '/connections/{ConnectionId}', params] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrdersOrderIdQueryKey(params: Parameters<typeof client.orders>[0]) {
  return ['orders', '/orders/{OrderId}', params] as const
}

export function getOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: Parameters<ReturnType<typeof client.orders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrdersOrderIdQueryKey>
  >({
    queryKey: getOrdersOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOutpostsOutpostIdInstanceTypesQueryKey(
  params: Parameters<typeof client.outposts>[0],
  options?: Parameters<ReturnType<typeof client.outposts>['instanceTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outposts', '/outposts/{OutpostId}/instanceTypes', params, keyArgs] as const
}

export function getOutpostsOutpostIdInstanceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: Parameters<ReturnType<typeof client.outposts>['instanceTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutpostsOutpostIdInstanceTypesQueryKey>
  >({
    queryKey: getOutpostsOutpostIdInstanceTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .outposts(params)
        .instanceTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOutpostsOutpostIdInstanceTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdInstanceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['instanceTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOutpostsOutpostIdInstanceTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOutpostsOutpostIdInstanceTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['instanceTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdInstanceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['instanceTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOutpostsOutpostIdInstanceTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSitesSiteIdAddressAddressTypeQueryKey(
  params: Parameters<typeof client.sites>[0],
  options: Parameters<ReturnType<typeof client.sites>['address#AddressType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sites', '/sites/{SiteId}/address#AddressType', params, keyArgs] as const
}

export function getSitesSiteIdAddressAddressTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: Parameters<ReturnType<typeof client.sites>['address#AddressType']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSitesSiteIdAddressAddressTypeQueryKey>
  >({
    queryKey: getSitesSiteIdAddressAddressTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sites(params)
        ['address#AddressType'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSitesSiteIdAddressAddressType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAddressAddressTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sites>['address#AddressType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSitesSiteIdAddressAddressTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSitesSiteIdAddressAddressType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sites>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['address#AddressType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSitesSiteIdAddressAddressTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sites>['address#AddressType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSitesSiteIdAddressAddressTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOutpostsOutpostIdAssetsQueryKey(
  params: Parameters<typeof client.outposts>[0],
  options?: Parameters<ReturnType<typeof client.outposts>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['outposts', '/outposts/{OutpostId}/assets', params, keyArgs] as const
}

export function getOutpostsOutpostIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: Parameters<ReturnType<typeof client.outposts>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutpostsOutpostIdAssetsQueryKey>
  >({
    queryKey: getOutpostsOutpostIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .outposts(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOutpostsOutpostIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOutpostsOutpostIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOutpostsOutpostIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.outposts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.outposts>['assets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutpostsOutpostIdAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.outposts>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOutpostsOutpostIdAssetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCatalogItemsQueryKey(options?: Parameters<typeof client.catalog.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/items', keyArgs] as const
}

export function getCatalogItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.items.get>>['error'], null>,
>(options?: Parameters<typeof client.catalog.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCatalogItemsQueryKey>
  >({
    queryKey: getCatalogItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.catalog.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCatalogItems<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCatalogItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCatalogItems<
  TData = Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.catalog.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCatalogItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.catalog.items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCatalogItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListOrdersQueryKey(
  options?: Parameters<(typeof client)['list-orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['list-orders', '/list-orders', keyArgs] as const
}

export function getListOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['list-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-orders']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['list-orders']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['list-orders']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListOrdersQueryKey>
  >({
    queryKey: getListOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['list-orders'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['list-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-orders']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['list-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['list-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListOrders<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['list-orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['list-orders']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['list-orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['list-orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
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
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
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

export function getPostConnectionsMutationKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function getPostConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connections.post>[0]
          options?: Parameters<typeof client.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSitesSiteIdAddressMutationKey() {
  return ['sites', '/sites/{SiteId}/address', 'PUT'] as const
}

export function getPutSitesSiteIdAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['address']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['address']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['address']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSitesSiteIdAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).address.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSitesSiteIdAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sites>['address']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['address']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['address']['put']>[0]
          options?: Parameters<ReturnType<typeof client.sites>['address']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSitesSiteIdAddressMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSitesSiteIdRackPhysicalPropertiesMutationKey() {
  return ['sites', '/sites/{SiteId}/rackPhysicalProperties', 'PATCH'] as const
}

export function getPatchSitesSiteIdRackPhysicalPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSitesSiteIdRackPhysicalPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sites(params).rackPhysicalProperties.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSitesSiteIdRackPhysicalProperties<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.sites>['rackPhysicalProperties']['patch']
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
  const mutationDefaults = getPatchSitesSiteIdRackPhysicalPropertiesMutationOptions<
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
