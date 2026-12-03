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

export function getAssetsKey() {
  return ['assets'] as const
}

export function getPackagingConfigurationsKey() {
  return ['packaging_configurations'] as const
}

export function getPackagingGroupsKey() {
  return ['packaging_groups'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutPackagingGroupsIdConfigureLogsMutationKey() {
  return ['packaging_groups', '/packaging_groups/{id}/configure_logs', 'PUT'] as const
}

export function getPutPackagingGroupsIdConfigureLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.packaging_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>[0]
      options?: Parameters<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPackagingGroupsIdConfigureLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .packaging_groups(params)
        .configure_logs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPackagingGroupsIdConfigureLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.packaging_groups>['configure_logs']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.packaging_groups>['configure_logs']['put']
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
  const mutationDefaults = getPutPackagingGroupsIdConfigureLogsMutationOptions<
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

export function getAssetsQueryKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssets<
  TData = Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssetsMutationKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assets.post>[0]
      options?: Parameters<typeof client.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.assets.post>[0]
          options?: Parameters<typeof client.assets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPackagingConfigurationsQueryKey(
  options?: Parameters<typeof client.packaging_configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['packaging_configurations', '/packaging_configurations', keyArgs] as const
}

export function getPackagingConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.packaging_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_configurations.get>>['error'], null>,
>(options?: Parameters<typeof client.packaging_configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.packaging_configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPackagingConfigurationsQueryKey>
  >({
    queryKey: getPackagingConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.packaging_configurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePackagingConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.packaging_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.packaging_configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.packaging_configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPackagingConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePackagingConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.packaging_configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_configurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.packaging_configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.packaging_configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPackagingConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPackagingConfigurationsMutationKey() {
  return ['packaging_configurations', '/packaging_configurations', 'POST'] as const
}

export function getPostPackagingConfigurationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.packaging_configurations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.packaging_configurations.post>[0]
      options?: Parameters<typeof client.packaging_configurations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPackagingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.packaging_configurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPackagingConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_configurations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.packaging_configurations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.packaging_configurations.post>[0]
          options?: Parameters<typeof client.packaging_configurations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPackagingConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPackagingGroupsQueryKey(
  options?: Parameters<typeof client.packaging_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['packaging_groups', '/packaging_groups', keyArgs] as const
}

export function getPackagingGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.packaging_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPackagingGroupsQueryKey>
  >({
    queryKey: getPackagingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.packaging_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePackagingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.packaging_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPackagingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePackagingGroups<
  TData = Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.packaging_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.packaging_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPackagingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPackagingGroupsMutationKey() {
  return ['packaging_groups', '/packaging_groups', 'POST'] as const
}

export function getPostPackagingGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.packaging_groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.packaging_groups.post>[0]
      options?: Parameters<typeof client.packaging_groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPackagingGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.packaging_groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPackagingGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.packaging_groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.packaging_groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.packaging_groups.post>[0]
          options?: Parameters<typeof client.packaging_groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPackagingGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssetsIdQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{id}', params] as const
}

export function getAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdQueryKey>
  >({
    queryKey: getAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAssetsIdMutationKey() {
  return ['assets', '/assets/{id}', 'DELETE'] as const
}

export function getDeleteAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPackagingConfigurationsIdQueryKey(
  params: Parameters<typeof client.packaging_configurations>[0],
) {
  return ['packaging_configurations', '/packaging_configurations/{id}', params] as const
}

export function getPackagingConfigurationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_configurations>[0],
  options?: Parameters<ReturnType<typeof client.packaging_configurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPackagingConfigurationsIdQueryKey>
  >({
    queryKey: getPackagingConfigurationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .packaging_configurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePackagingConfigurationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_configurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.packaging_configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPackagingConfigurationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePackagingConfigurationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_configurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.packaging_configurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPackagingConfigurationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePackagingConfigurationsIdMutationKey() {
  return ['packaging_configurations', '/packaging_configurations/{id}', 'DELETE'] as const
}

export function getDeletePackagingConfigurationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.packaging_configurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.packaging_configurations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.packaging_configurations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePackagingConfigurationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.packaging_configurations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePackagingConfigurationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.packaging_configurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_configurations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.packaging_configurations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.packaging_configurations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePackagingConfigurationsIdMutationOptions<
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

export function getPackagingGroupsIdQueryKey(
  params: Parameters<typeof client.packaging_groups>[0],
) {
  return ['packaging_groups', '/packaging_groups/{id}', params] as const
}

export function getPackagingGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: Parameters<ReturnType<typeof client.packaging_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPackagingGroupsIdQueryKey>
  >({
    queryKey: getPackagingGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .packaging_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePackagingGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.packaging_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPackagingGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePackagingGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPackagingGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.packaging_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPackagingGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPackagingGroupsIdMutationKey() {
  return ['packaging_groups', '/packaging_groups/{id}', 'PUT'] as const
}

export function getPutPackagingGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.packaging_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.packaging_groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.packaging_groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPackagingGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.packaging_groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPackagingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.packaging_groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.packaging_groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPackagingGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePackagingGroupsIdMutationKey() {
  return ['packaging_groups', '/packaging_groups/{id}', 'DELETE'] as const
}

export function getDeletePackagingGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.packaging_groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.packaging_groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.packaging_groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePackagingGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.packaging_groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePackagingGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.packaging_groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.packaging_groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.packaging_groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.packaging_groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePackagingGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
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
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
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
