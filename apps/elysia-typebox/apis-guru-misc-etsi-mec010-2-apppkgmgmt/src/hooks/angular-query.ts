import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectAppPackages<
  TData = Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.app_packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAppPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.app_packages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppPackagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAppPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.app_packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppPackagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAppPackagesAppPkgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppPackagesAppPkgIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteAppPackagesAppPkgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppPackagesAppPkgIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchAppPackagesAppPkgId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAppPackagesAppPkgIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAppPackagesAppPkgIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppPackagesAppPkgIdAppdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectAppPackagesAppPkgIdPackageContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppPackagesAppPkgIdPackageContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPutAppPackagesAppPkgIdPackageContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.app_packages>['package_content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.app_packages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppPackagesAppPkgIdPackageContentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectOnboardedAppPackagesAppDIdAppd<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.onboarded_app_packages>['appd']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.onboarded_app_packages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOnboardedAppPackagesAppDIdAppdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectOnboardedAppPackagesAppDIdPackageContent<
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
  params: () => Parameters<typeof client.onboarded_app_packages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOnboardedAppPackagesAppDIdPackageContentQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutOnboardedAppPackagesAppDIdPackageContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.onboarded_app_packages>['package_content']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.onboarded_app_packages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOnboardedAppPackagesAppDIdPackageContentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteSubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSubscriptionsSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostUserDefinedNotification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user_defined_notification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserDefinedNotificationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
