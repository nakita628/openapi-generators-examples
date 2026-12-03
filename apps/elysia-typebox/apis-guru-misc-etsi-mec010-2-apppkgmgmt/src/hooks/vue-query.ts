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

export function getAppPackagesQueryOptions(
  options?: Parameters<typeof client.app_packages.get>[0],
) {
  return {
    queryKey: getAppPackagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.app_packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAppPackages<
  TData = Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
          ReturnType<typeof getAppPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app_packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppPackagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.app_packages.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.app_packages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.app_packages.post>[0]
            options?: Parameters<typeof client.app_packages.post>[1]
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

export function getAppPackagesAppPkgIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
) {
  return ['app_packages', '/app_packages/{appPkgId}', toValue(params)] as const
}

export function getAppPackagesAppPkgIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.app_packages>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppPackagesAppPkgIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .app_packages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppPackagesAppPkgIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppPackagesAppPkgIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .app_packages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>) {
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
      const { data, error } = await client.app_packages(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>) {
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
      const { data, error } = await client.app_packages(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['app_packages', '/app_packages/{appPkgId}/appd', toValue(params), keyArgs] as const
}

export function getAppPackagesAppPkgIdAppdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.app_packages>['appd']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppPackagesAppPkgIdAppdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .app_packages(toValue(params))
        .appd.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppPackagesAppPkgIdAppdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppPackagesAppPkgIdAppdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .app_packages(toValue(params))
          .appd.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppPackagesAppPkgIdPackageContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
) {
  return ['app_packages', '/app_packages/{appPkgId}/package_content', toValue(params)] as const
}

export function getAppPackagesAppPkgIdPackageContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.app_packages>['package_content']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppPackagesAppPkgIdPackageContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .app_packages(toValue(params))
        .package_content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppPackagesAppPkgIdPackageContentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAppPackagesAppPkgIdPackageContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .app_packages(toValue(params))
          .package_content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>) {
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
      const { data, error } = await client
        .app_packages(toValue(params))
        .package_content.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.app_packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.app_packages>['package_content']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.app_packages>['package_content']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'onboarded_app_packages',
    '/onboarded_app_packages/{appDId}/appd',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOnboardedAppPackagesAppDIdAppdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: Parameters<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>[0],
) {
  return {
    queryKey: computed(() => getOnboardedAppPackagesAppDIdAppdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .onboarded_app_packages(toValue(params))
        .appd.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOnboardedAppPackagesAppDIdAppdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOnboardedAppPackagesAppDIdAppdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .onboarded_app_packages(toValue(params))
          .appd.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOnboardedAppPackagesAppDIdPackageContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
) {
  return [
    'onboarded_app_packages',
    '/onboarded_app_packages/{appDId}/package_content',
    toValue(params),
  ] as const
}

export function getOnboardedAppPackagesAppDIdPackageContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: Parameters<
    ReturnType<typeof client.onboarded_app_packages>['package_content']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOnboardedAppPackagesAppDIdPackageContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .onboarded_app_packages(toValue(params))
        .package_content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOnboardedAppPackagesAppDIdPackageContentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOnboardedAppPackagesAppDIdPackageContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .onboarded_app_packages(toValue(params))
          .package_content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>) {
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
        .onboarded_app_packages(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.onboarded_app_packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSubscriptionsQueryOptions(
  options?: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subscriptions.post>[0]
            options?: Parameters<typeof client.subscriptions.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
) {
  return ['subscriptions', '/subscriptions/{subscriptionId}', toValue(params)] as const
}

export function getSubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>) {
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
      const { data, error } = await client.subscriptions(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
