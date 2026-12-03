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

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getIndexPhpAppsThemingImageKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/theming/image/{key}', toValue(params), keyArgs] as const
}

export function getIndexPhpAppsThemingImageKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAppsThemingImageKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming
        .image(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingImageKey<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsThemingImageKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAppsThemingImageKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming
          .image(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsThemingManifestAppQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0]
  >,
) {
  return ['index.php', '/index.php/apps/theming/manifest/{app}', toValue(params)] as const
}

export function getIndexPhpAppsThemingManifestAppQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAppsThemingManifestAppQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming
        .manifest(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingManifestApp<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsThemingManifestAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAppsThemingManifestAppQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming
          .manifest(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsThemingFaviconAppQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0]
  >,
) {
  return ['index.php', '/index.php/apps/theming/favicon/{app}', toValue(params)] as const
}

export function getIndexPhpAppsThemingFaviconAppQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAppsThemingFaviconAppQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming
        .favicon(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingFaviconApp<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsThemingFaviconAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAppsThemingFaviconAppQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming
          .favicon(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsThemingIconAppQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0]>,
) {
  return ['index.php', '/index.php/apps/theming/icon/{app}', toValue(params)] as const
}

export function getIndexPhpAppsThemingIconAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAppsThemingIconAppQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming
        .icon(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingIconApp<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsThemingIconAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAppsThemingIconAppQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming
          .icon(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsThemingImgAppImageQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0]
  >,
) {
  return [
    'index.php',
    '/index.php/apps/theming/img/{app}/{image}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndexPhpAppsThemingImgAppImageQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAppsThemingImgAppImageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming
        .img(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingImgAppImage<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getIndexPhpAppsThemingImgAppImageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAppsThemingImgAppImageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming
          .img(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAppsThemingBackgroundQueryKey() {
  return ['index.php', '/index.php/apps/theming/background'] as const
}

export function getIndexPhpAppsThemingBackgroundQueryOptions(
  options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0],
) {
  return {
    queryKey: getIndexPhpAppsThemingBackgroundQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].apps.theming.background.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAppsThemingBackground<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAppsThemingBackgroundQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpAppsThemingBackgroundQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].apps.theming.background.get({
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0]
  >,
) {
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
        .background(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexPhpAppsThemingBackgroundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpAppsThemingBackgroundTypeMutationOptions<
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

export function useDeleteIndexPhpAppsThemingBackgroundCustom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['custom']['delete']>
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexPhpAppsThemingBackgroundCustomMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]
  >,
) {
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
        .theme(toValue(params))
        .enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]
  >,
) {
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
        .theme(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsThemingApiV1ThemeThemeId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdMutationOptions<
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
