import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getOcsV2PhpAppsAppstoreApiV1AppsCategoriesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps/categories'] as const
}

export function getOcsV2PhpAppsAppstoreApiV1AppsCategoriesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsAppstoreApiV1AppsCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsAppstoreApiV1AppsCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsAppstoreApiV1AppsCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsAppstoreApiV1AppsCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.categories.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsAppstoreApiV1AppsQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps', keyArgs] as const
}

export function getOcsV2PhpAppsAppstoreApiV1AppsQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsAppstoreApiV1AppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsAppstoreApiV1Apps<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsAppstoreApiV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsAppstoreApiV1AppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppstoreApiV1AppsEnableMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps/enable', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppstoreApiV1AppsEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppstoreApiV1AppsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.enable.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppstoreApiV1AppsEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['enable']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppstoreApiV1AppsEnableMutationOptions<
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

export function getPostOcsV2PhpAppsAppstoreApiV1AppsDisableMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps/disable', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppstoreApiV1AppsDisableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppstoreApiV1AppsDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.disable.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppstoreApiV1AppsDisable<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['disable']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppstoreApiV1AppsDisableMutationOptions<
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

export function getPostOcsV2PhpAppsAppstoreApiV1AppsUninstallMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppstoreApiV1AppsUninstallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppstoreApiV1AppsUninstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.uninstall.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppstoreApiV1AppsUninstall<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['uninstall']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppstoreApiV1AppsUninstallMutationOptions<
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

export function getPostOcsV2PhpAppsAppstoreApiV1AppsUpdateMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/apps/update', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppstoreApiV1AppsUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppstoreApiV1AppsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.apps.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppstoreApiV1AppsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['apps']['update']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppstoreApiV1AppsUpdateMutationOptions<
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

export function getPostOcsV2PhpAppsAppstoreApiV1BundlesEnableMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/appstore/api/v1/bundles/enable', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppstoreApiV1BundlesEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppstoreApiV1BundlesEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.appstore.api.v1.bundles.enable.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppstoreApiV1BundlesEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['appstore']['api']['v1']['bundles']['enable']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppstoreApiV1BundlesEnableMutationOptions<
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
