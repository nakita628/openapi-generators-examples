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
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingImageKeyQueryKey>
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
      ...getIndexPhpAppsThemingImageKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingImageKey<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingImageKeyQueryKey>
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
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingImageKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getIndexPhpAppsThemingManifestAppQueryKey>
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
      ...getIndexPhpAppsThemingManifestAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingManifestApp<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingManifestAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getIndexPhpAppsThemingFaviconAppQueryKey>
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
      ...getIndexPhpAppsThemingFaviconAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingFaviconApp<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingFaviconAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingIconAppQueryKey>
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
      ...getIndexPhpAppsThemingIconAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingIconApp<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingIconAppQueryKey>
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
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingIconAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      ...getIndexPhpAppsThemingImgAppImageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingImgAppImage<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingImgAppImageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingBackgroundQueryKey>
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
      ...getIndexPhpAppsThemingBackgroundQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexPhpAppsThemingBackground<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpAppsThemingBackgroundQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getIndexPhpAppsThemingBackgroundQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function usePostIndexPhpAppsThemingBackgroundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0],
  options?: {
    mutation?: Omit<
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
