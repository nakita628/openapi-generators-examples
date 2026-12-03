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

export function getAppPackagesKey() {
  return ['app_packages'] as const
}

export function getOnboardedAppPackagesKey() {
  return ['onboarded_app_packages'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getUserDefinedNotificationKey() {
  return ['user_defined_notification'] as const
}

export function getAppPackagesQueryKey(options?: Parameters<typeof client.app_packages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app_packages', '/app_packages', keyArgs] as const
}

export function getAppPackagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.get>>['error'], null>,
>(options?: Parameters<typeof client.app_packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppPackagesQueryKey>
  >({
    queryKey: getAppPackagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.app_packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppPackages<
  TData = Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app_packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppPackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppPackages<
  TData = Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app_packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppPackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppPackagesMutationKey() {
  return ['app_packages', '/app_packages', 'POST'] as const
}

export function getPostAppPackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.app_packages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.app_packages.post>[0]
      options?: Parameters<typeof client.app_packages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app_packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.app_packages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.app_packages.post>[0]
          options?: Parameters<typeof client.app_packages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppPackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppPackagesAppPkgIdQueryKey(params: Parameters<typeof client.app_packages>[0]) {
  return ['app_packages', '/app_packages/{appPkgId}', params] as const
}

export function getAppPackagesAppPkgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: Parameters<ReturnType<typeof client.app_packages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppPackagesAppPkgIdQueryKey>
  >({
    queryKey: getAppPackagesAppPkgIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .app_packages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppPackagesAppPkgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppPackagesAppPkgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppPackagesAppPkgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppPackagesAppPkgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAppPackagesAppPkgIdMutationKey() {
  return ['app_packages', '/app_packages/{appPkgId}', 'DELETE'] as const
}

export function getDeleteAppPackagesAppPkgIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.app_packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.app_packages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.app_packages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppPackagesAppPkgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app_packages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppPackagesAppPkgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.app_packages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.app_packages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppPackagesAppPkgIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAppPackagesAppPkgIdMutationKey() {
  return ['app_packages', '/app_packages/{appPkgId}', 'PATCH'] as const
}

export function getPatchAppPackagesAppPkgIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.app_packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.app_packages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.app_packages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppPackagesAppPkgIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app_packages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppPackagesAppPkgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.app_packages>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.app_packages>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAppPackagesAppPkgIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppPackagesAppPkgIdAppdQueryKey(
  params: Parameters<typeof client.app_packages>[0],
  options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app_packages', '/app_packages/{appPkgId}/appd', params, keyArgs] as const
}

export function getAppPackagesAppPkgIdAppdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppPackagesAppPkgIdAppdQueryKey>
  >({
    queryKey: getAppPackagesAppPkgIdAppdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .app_packages(params)
        .appd.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppPackagesAppPkgIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdAppdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppPackagesAppPkgIdAppdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppPackagesAppPkgIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdAppdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppPackagesAppPkgIdAppdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppPackagesAppPkgIdPackageContentQueryKey(
  params: Parameters<typeof client.app_packages>[0],
) {
  return ['app_packages', '/app_packages/{appPkgId}/package_content', params] as const
}

export function getAppPackagesAppPkgIdPackageContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppPackagesAppPkgIdPackageContentQueryKey>
  >({
    queryKey: getAppPackagesAppPkgIdPackageContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .app_packages(params)
        .package_content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppPackagesAppPkgIdPackageContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdPackageContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppPackagesAppPkgIdPackageContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppPackagesAppPkgIdPackageContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesAppPkgIdPackageContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppPackagesAppPkgIdPackageContentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppPackagesAppPkgIdPackageContentMutationKey() {
  return ['app_packages', '/app_packages/{appPkgId}/package_content', 'PUT'] as const
}

export function getPutAppPackagesAppPkgIdPackageContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.app_packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.app_packages>['package_content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppPackagesAppPkgIdPackageContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.app_packages(params).package_content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppPackagesAppPkgIdPackageContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.app_packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.app_packages>['package_content']['put']>[0]
          options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppPackagesAppPkgIdPackageContentMutationOptions<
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

export function getOnboardedAppPackagesAppDIdAppdQueryKey(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'onboarded_app_packages',
    '/onboarded_app_packages/{appDId}/appd',
    params,
    keyArgs,
  ] as const
}

export function getOnboardedAppPackagesAppDIdAppdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOnboardedAppPackagesAppDIdAppdQueryKey>
  >({
    queryKey: getOnboardedAppPackagesAppDIdAppdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .onboarded_app_packages(params)
        .appd.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOnboardedAppPackagesAppDIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardedAppPackagesAppDIdAppdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOnboardedAppPackagesAppDIdAppdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOnboardedAppPackagesAppDIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardedAppPackagesAppDIdAppdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOnboardedAppPackagesAppDIdAppdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOnboardedAppPackagesAppDIdPackageContentQueryKey(
  params: Parameters<typeof client.onboarded_app_packages>[0],
) {
  return [
    'onboarded_app_packages',
    '/onboarded_app_packages/{appDId}/package_content',
    params,
  ] as const
}

export function getOnboardedAppPackagesAppDIdPackageContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: Parameters<
    ReturnType<typeof client.onboarded_app_packages>['package_content']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOnboardedAppPackagesAppDIdPackageContentQueryKey>
  >({
    queryKey: getOnboardedAppPackagesAppDIdPackageContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .onboarded_app_packages(params)
        .package_content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOnboardedAppPackagesAppDIdPackageContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardedAppPackagesAppDIdPackageContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.onboarded_app_packages>['package_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOnboardedAppPackagesAppDIdPackageContentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOnboardedAppPackagesAppDIdPackageContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOnboardedAppPackagesAppDIdPackageContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.onboarded_app_packages>['package_content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOnboardedAppPackagesAppDIdPackageContentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOnboardedAppPackagesAppDIdPackageContentMutationKey() {
  return [
    'onboarded_app_packages',
    '/onboarded_app_packages/{appDId}/package_content',
    'PUT',
  ] as const
}

export function getPutOnboardedAppPackagesAppDIdPackageContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.onboarded_app_packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.onboarded_app_packages>['package_content']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.onboarded_app_packages>['package_content']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOnboardedAppPackagesAppDIdPackageContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .onboarded_app_packages(params)
        .package_content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOnboardedAppPackagesAppDIdPackageContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.onboarded_app_packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.onboarded_app_packages>['package_content']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.onboarded_app_packages>['package_content']['put']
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
  const mutationDefaults = getPutOnboardedAppPackagesAppDIdPackageContentMutationOptions<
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

export function getSubscriptionsQueryKey() {
  return ['subscriptions', '/subscriptions'] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function getPostSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscriptions.post>[0]
          options?: Parameters<typeof client.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', params] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSubscriptionsSubscriptionIdMutationKey() {
  return ['subscriptions', '/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteSubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSubscriptionsSubscriptionIdMutationOptions<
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

export function getPostUserDefinedNotificationMutationKey() {
  return ['user_defined_notification', '/user_defined_notification', 'POST'] as const
}

export function getPostUserDefinedNotificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_defined_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user_defined_notification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user_defined_notification.post>[0]
      options?: Parameters<typeof client.user_defined_notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserDefinedNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_defined_notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserDefinedNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_defined_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_defined_notification.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user_defined_notification.post>[0]
          options?: Parameters<typeof client.user_defined_notification.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserDefinedNotificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
