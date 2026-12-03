import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getIndexPhpAppsThemingImageKeyQueryKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/theming/image/{key}', params, keyArgs] as const
}

export function getIndexPhpAppsThemingImageKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingImageKeyQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingImageKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming
        .image(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingImageKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingImageKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAppsThemingImageKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAppsThemingManifestAppQueryKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
) {
  return ['index.php', '/index.php/apps/theming/manifest/{app}', params] as const
}

export function getIndexPhpAppsThemingManifestAppQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingManifestAppQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingManifestAppQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming
        .manifest(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingManifestApp<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingManifestAppQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAppsThemingManifestAppQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAppsThemingFaviconAppQueryKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
) {
  return ['index.php', '/index.php/apps/theming/favicon/{app}', params] as const
}

export function getIndexPhpAppsThemingFaviconAppQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingFaviconAppQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingFaviconAppQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming
        .favicon(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingFaviconApp<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingFaviconAppQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAppsThemingFaviconAppQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAppsThemingIconAppQueryKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
) {
  return ['index.php', '/index.php/apps/theming/icon/{app}', params] as const
}

export function getIndexPhpAppsThemingIconAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingIconAppQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingIconAppQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming
        .icon(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingIconApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingIconAppQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAppsThemingIconAppQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAppsThemingImgAppImageQueryKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0],
) {
  return ['index.php', '/index.php/apps/theming/img/{app}/{image}', params, params2] as const
}

export function getIndexPhpAppsThemingImgAppImageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingImgAppImageQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingImgAppImageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming
        .img(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingImgAppImage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['index.php']['apps']['theming']['img']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingImgAppImageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAppsThemingImgAppImageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAppsThemingBackgroundQueryKey() {
  return ['index.php', '/index.php/apps/theming/background'] as const
}

export function getIndexPhpAppsThemingBackgroundQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAppsThemingBackgroundQueryKey>
  >({
    queryKey: getIndexPhpAppsThemingBackgroundQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].apps.theming.background.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAppsThemingBackground<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAppsThemingBackgroundQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getIndexPhpAppsThemingBackgroundQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostIndexPhpAppsThemingBackgroundTypeMutationKey() {
  return ['index.php', '/index.php/apps/theming/background/{type}', 'POST'] as const
}

export function getPostIndexPhpAppsThemingBackgroundTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpAppsThemingBackgroundTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].apps.theming
        .background(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpAppsThemingBackgroundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexPhpAppsThemingBackgroundTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteIndexPhpAppsThemingBackgroundCustomMutationKey() {
  return ['index.php', '/index.php/apps/theming/background/custom', 'DELETE'] as const
}

export function getDeleteIndexPhpAppsThemingBackgroundCustomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['custom']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
      >[0]
      options: Parameters<
        (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexPhpAppsThemingBackgroundCustomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].apps.theming.background.custom.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteIndexPhpAppsThemingBackgroundCustom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['custom']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
            >[0]
            options: Parameters<
              (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIndexPhpAppsThemingBackgroundCustomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}/enable', 'PUT'] as const
}

export function getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
        >['enable']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
          >['enable']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
        >['enable']['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
        >['enable']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.theming.api.v1
        .theme(params)
        .enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
        >['enable']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
                >['enable']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['enable']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['enable']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.theming.api.v1
        .theme(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpAppsThemingApiV1ThemeThemeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
